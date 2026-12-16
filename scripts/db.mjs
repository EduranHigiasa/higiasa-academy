// Herramienta de base de datos para el modo local sin Docker.
//   node scripts/db.mjs migrate   -> aplica migraciones pendientes
//   node scripts/db.mjs seed      -> carga supabase/seed.sql
//   node scripts/db.mjs reset     -> borra datos de la app y usuarios, migra y siembra (DESTRUCTIVO, solo local)
// Con Docker use: npx supabase db reset
import { config } from "dotenv";
import pg from "pg";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
config({ path: ".env.local" });

const url = process.env.DATABASE_URL;
if (!url) { console.error("Falta DATABASE_URL (.env.local)"); process.exit(1); }
if (!/localhost|127\.0\.0\.1/.test(url) && !process.argv.includes("--allow-remote")) {
  console.error("Por seguridad este script solo opera sobre una base local (use --allow-remote bajo su responsabilidad).");
  process.exit(1);
}
const cmd = process.argv[2];
const client = new pg.Client({ connectionString: url });
await client.connect();

async function migrate() {
  await client.query("create schema if not exists app_meta; create table if not exists app_meta.migrations(name text primary key, applied_at timestamptz default now())");
  const done = new Set((await client.query("select name from app_meta.migrations")).rows.map((r) => r.name));
  const dir = "supabase/migrations";
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    if (done.has(f)) continue;
    process.stdout.write(`Aplicando ${f}... `);
    await client.query("begin");
    try {
      await client.query(readFileSync(join(dir, f), "utf8"));
      await client.query("insert into app_meta.migrations(name) values ($1)", [f]);
      await client.query("commit");
      console.log("ok");
    } catch (e) {
      await client.query("rollback");
      console.log("ERROR");
      throw e;
    }
  }
  await client.query("notify pgrst, 'reload schema'");
}
async function seed() {
  process.stdout.write("Cargando semilla... ");
  await client.query(readFileSync(process.env.SEED_FILE || "supabase/seed.sql", "utf8"));
  await client.query("notify pgrst, 'reload schema'");
  console.log("ok");
}
async function reset() {
  await client.query(`
    drop schema if exists public cascade; create schema public;
    grant usage on schema public to anon, authenticated, service_role;
    grant all on schema public to postgres;
    drop schema if exists app_meta cascade;
    truncate auth.users cascade;`);
  await migrate();
  await seed();
}
try {
  if (cmd === "migrate") await migrate();
  else if (cmd === "seed") await seed();
  else if (cmd === "reset") await reset();
  else console.log("Uso: node scripts/db.mjs migrate|seed|reset");
} catch (e) {
  console.error(e.message, e.where ?? "", e.position ? `pos ${e.position}` : "");
  process.exitCode = 1;
} finally { await client.end(); }
