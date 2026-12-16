// Genera .env.local con secretos aleatorios para el stack local (sin Docker).
// No sobrescribe un .env.local existente salvo con --force.
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { SignJWT } from "jose";

const target = ".env.local";
if (existsSync(target) && !process.argv.includes("--force")) {
  console.log(".env.local ya existe; no se modifica (use --force para regenerar).");
  process.exit(0);
}
const rnd = (n = 24) => randomBytes(n).toString("base64url");
const jwtSecret = rnd(48);
const key = new TextEncoder().encode(jwtSecret);
const tenYears = Math.floor(Date.now() / 1000) + 10 * 365 * 24 * 3600;
const sign = (role) =>
  new SignJWT({ role, iss: "supabase-local" }).setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt().setExpirationTime(tenYears).sign(key);
const pg = rnd(18);
const values = {
  JWT_SECRET: jwtSecret,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: await sign("anon"),
  SUPABASE_SERVICE_ROLE_KEY: await sign("service_role"),
  POSTGRES_PASSWORD: pg,
  AUTHENTICATOR_PASSWORD: rnd(18),
  AUTH_ADMIN_PASSWORD: rnd(18),
  FILE_URL_SIGNING_SECRET: rnd(32),
  RATE_LIMIT_SALT: rnd(16),
  DATABASE_URL: `postgresql://postgres:${pg}@localhost:54322/postgres`,
};
let out = readFileSync(".env.example", "utf8");
for (const [k, v] of Object.entries(values)) {
  out = out.replace(new RegExp(`^${k}=.*$`, "m"), `${k}=${v}`);
}
writeFileSync(target, out, { mode: 0o600 });
console.log("Generado .env.local con secretos aleatorios.");
