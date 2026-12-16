#!/usr/bin/env bash
# Descarga binarios oficiales de PostgREST y Supabase Auth (GoTrue) desde GitHub Releases.
# Solo es necesario en el modo "sin Docker". Con Docker use `npx supabase start`.
set -euo pipefail
DIR="$(cd "$(dirname "$0")/.." && pwd)/.local-stack"
mkdir -p "$DIR/bin" "$DIR/auth"
PGRST_VERSION="${PGRST_VERSION:-v12.2.3}"
AUTH_VERSION="${AUTH_VERSION:-v2.170.0}"
if [ ! -x "$DIR/bin/postgrest" ]; then
  echo "Descargando PostgREST $PGRST_VERSION..."
  curl -fsSL "https://github.com/PostgREST/postgrest/releases/download/$PGRST_VERSION/postgrest-$PGRST_VERSION-linux-static-x64.tar.xz" -o "$DIR/pgrst.tar.xz"
  tar xf "$DIR/pgrst.tar.xz" -C "$DIR/bin" && rm "$DIR/pgrst.tar.xz"
fi
if [ ! -x "$DIR/auth/auth" ]; then
  echo "Descargando Supabase Auth $AUTH_VERSION..."
  curl -fsSL "https://github.com/supabase/auth/releases/download/$AUTH_VERSION/auth-$AUTH_VERSION-x86.tar.gz" -o "$DIR/auth.tgz"
  tar xzf "$DIR/auth.tgz" -C "$DIR/auth" && rm "$DIR/auth.tgz"
fi
echo "Binarios listos en $DIR"
