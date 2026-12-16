#!/usr/bin/env bash
# Inicia el stack local "sin Docker": PostgreSQL + Supabase Auth + PostgREST + buzón SMTP + gateway.
# Equivale a `npx supabase start` cuando Docker no está disponible.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LS="$ROOT/.local-stack"
cd "$ROOT"
[ -f .env.local ] || node scripts/gen-keys.mjs
set -a; source .env.local; set +a
[ -x "$LS/bin/postgrest" ] || bash local-stack/install.sh
mkdir -p "$LS/logs" "$LS/pids" "$LS/storage" "$LS/mail"
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
PGDATA="$LS/pgdata"
RUNAS=""
if [ "$(id -u)" = "0" ]; then RUNAS="runuser -u postgres --"; fi

if [ ! -f "$PGDATA/PG_VERSION" ]; then
  echo "Inicializando cluster PostgreSQL en $PGDATA"
  mkdir -p "$PGDATA"; [ -n "$RUNAS" ] && chown postgres:postgres "$PGDATA"
  PWFILE="$(mktemp)"; echo "$POSTGRES_PASSWORD" > "$PWFILE"; chmod 644 "$PWFILE"
  $RUNAS "$PGBIN/initdb" -D "$PGDATA" -U postgres --pwfile="$PWFILE" -A scram-sha-256 -E UTF8 --locale=C.UTF-8 >/dev/null
  rm -f "$PWFILE"
  cat >> "$PGDATA/postgresql.conf" <<CONF
port = 54322
listen_addresses = 'localhost'
unix_socket_directories = '/tmp'
timezone = 'UTC'
log_timezone = 'UTC'
CONF
  FRESH=1
fi
if ! $RUNAS "$PGBIN/pg_ctl" -D "$PGDATA" status >/dev/null 2>&1; then
  $RUNAS "$PGBIN/pg_ctl" -D "$PGDATA" -l /tmp/higiasa-pg.log -w start >/dev/null
fi
export PGPASSWORD="$POSTGRES_PASSWORD"
PSQL="psql -h localhost -p 54322 -U postgres -d postgres -v ON_ERROR_STOP=1 -q"
if [ "${FRESH:-0}" = "1" ]; then
  PGOPTIONS="-c bootstrap.authenticator_password=$AUTHENTICATOR_PASSWORD -c bootstrap.auth_admin_password=$AUTH_ADMIN_PASSWORD" $PSQL -f local-stack/bootstrap.sql
fi

start_bg() { # nombre, directorio, comando...
  local name="$1" dir="$2"; shift 2
  if [ -f "$LS/pids/$name.pid" ] && kill -0 "$(cat "$LS/pids/$name.pid")" 2>/dev/null; then return; fi
  (cd "$dir" && nohup "$@" > "$LS/logs/$name.log" 2>&1 & echo $! > "$LS/pids/$name.pid")
}

start_bg mail "$ROOT" node local-stack/mailcatcher.mjs
sleep 1

GOTRUE_API_HOST=127.0.0.1 PORT=9999 GOTRUE_API_PORT=9999 \
API_EXTERNAL_URL="http://localhost:54321/auth/v1" \
GOTRUE_DB_DRIVER=postgres \
GOTRUE_DB_DATABASE_URL="postgres://supabase_auth_admin:$AUTH_ADMIN_PASSWORD@localhost:54322/postgres?search_path=auth" \
GOTRUE_SITE_URL="$NEXT_PUBLIC_SITE_URL" GOTRUE_URI_ALLOW_LIST="$NEXT_PUBLIC_SITE_URL/**" \
GOTRUE_JWT_SECRET="$JWT_SECRET" GOTRUE_JWT_EXP=3600 GOTRUE_JWT_AUD=authenticated \
GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated GOTRUE_JWT_ADMIN_ROLES=service_role \
GOTRUE_EXTERNAL_EMAIL_ENABLED=true GOTRUE_MAILER_AUTOCONFIRM=false GOTRUE_DISABLE_SIGNUP=false \
GOTRUE_SMTP_HOST=127.0.0.1 GOTRUE_SMTP_PORT=54325 GOTRUE_SMTP_ADMIN_EMAIL=no-responder@higiasa-academy.local \
GOTRUE_SMTP_SENDER_NAME="HIGIASA ACADEMY" GOTRUE_SMTP_USER="" GOTRUE_SMTP_PASS="" \
GOTRUE_MAILER_URLPATHS_CONFIRMATION=/auth/v1/verify GOTRUE_MAILER_URLPATHS_RECOVERY=/auth/v1/verify \
GOTRUE_MAILER_URLPATHS_INVITE=/auth/v1/verify GOTRUE_MAILER_URLPATHS_EMAIL_CHANGE=/auth/v1/verify \
GOTRUE_MAILER_SUBJECTS_CONFIRMATION="Confirme su correo - HIGIASA ACADEMY" \
GOTRUE_MAILER_SUBJECTS_RECOVERY="Recuperación de contraseña - HIGIASA ACADEMY" \
GOTRUE_PASSWORD_MIN_LENGTH=10 GOTRUE_PASSWORD_REQUIRED_CHARACTERS="abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789" \
GOTRUE_MAILER_TEMPLATES_CONFIRMATION="$NEXT_PUBLIC_SITE_URL/email-templates/confirmacion.html" GOTRUE_MAILER_TEMPLATES_RECOVERY="$NEXT_PUBLIC_SITE_URL/email-templates/recuperacion.html" GOTRUE_MAILER_TEMPLATES_INVITE="$NEXT_PUBLIC_SITE_URL/email-templates/invitacion.html" \
GOTRUE_MFA_TOTP_ENROLL_ENABLED=true GOTRUE_MFA_TOTP_VERIFY_ENABLED=true GOTRUE_MFA_MAX_ENROLLED_FACTORS=5 \
GOTRUE_SECURITY_REFRESH_TOKEN_ROTATION_ENABLED=true \
GOTRUE_RATE_LIMIT_EMAIL_SENT="${GOTRUE_RATE_LIMIT_EMAIL_SENT:-500}" GOTRUE_RATE_LIMIT_VERIFY=1000 GOTRUE_RATE_LIMIT_TOKEN_REFRESH=1000 GOTRUE_RATE_LIMIT_SIGN_IN_SIGN_UPS=1000 \
GOTRUE_SMTP_MAX_FREQUENCY=1s GOTRUE_LOG_LEVEL=info \
start_bg auth "$LS/auth" "$LS/auth/auth"

for i in $(seq 1 40); do
  if $PSQL -tAc "select 1 from pg_tables where schemaname='auth' and tablename='one_time_tokens'" | grep -q 1; then break; fi; sleep 0.5
done

PGRST_DB_URI="postgres://authenticator:$AUTHENTICATOR_PASSWORD@localhost:54322/postgres" \
PGRST_DB_SCHEMAS=public PGRST_DB_ANON_ROLE=anon PGRST_JWT_SECRET="$JWT_SECRET" \
PGRST_DB_USE_LEGACY_GUCS=false PGRST_SERVER_PORT=54330 PGRST_SERVER_HOST=127.0.0.1 \
PGRST_DB_CHANNEL_ENABLED=true PGRST_DB_MAX_ROWS=5000 PGRST_DB_EXTRA_SEARCH_PATH=public,extensions \
start_bg rest "$ROOT" "$LS/bin/postgrest"

start_bg gateway "$ROOT" node local-stack/gateway.mjs
sleep 1
echo "Stack local listo:"
echo "  API Supabase:  http://localhost:54321  (auth/v1, rest/v1)"
echo "  PostgreSQL:    localhost:54322"
echo "  Buzón local:   http://localhost:54324"
