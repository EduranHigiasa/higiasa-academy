// Crea (o promueve) la cuenta de superadministrador en un proyecto Supabase.
// Uso:
//   node scripts/create-superadmin.mjs --email persona@empresa.com --nombres "Nombres" --apellidos "Apellidos" --cedula 1712345678
// Lee NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY del entorno o de .env.local.
// Genera una contraseña temporal que se muestra UNA vez: cámbiela al ingresar (Mi perfil / Restablecer contraseña).
import { config } from "dotenv";
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

config({ path: ".env.local", quiet: true });
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const email = arg("email")?.trim().toLowerCase(), first = arg("nombres")?.trim(), last = arg("apellidos")?.trim();
const idType = arg("pasaporte") ? "pasaporte" : "cedula", idNumber = (arg("cedula") ?? arg("pasaporte"))?.trim().toUpperCase();

function validCedula(v) {
  if (!/^\d{10}$/.test(v)) return false;
  const prov = Number(v.slice(0, 2)); if (!((prov >= 1 && prov <= 24) || prov === 30) || Number(v[2]) >= 6) return false;
  let sum = 0; for (let i = 0; i < 9; i++) { let d = Number(v[i]) * (i % 2 === 0 ? 2 : 1); if (d > 9) d -= 9; sum += d; }
  return (10 - (sum % 10)) % 10 === Number(v[9]);
}
if (!email || !first || !last || !idNumber) { console.error("Faltan datos. Ver el uso al inicio de este archivo."); process.exit(1); }
if (idType === "cedula" && !validCedula(idNumber)) { console.error("Cédula inválida."); process.exit(1); }

const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error("Configure NEXT_PUBLIC_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY."); process.exit(1); }
const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const { data: existing } = await sb.from("profiles").select("id").eq("email", email).maybeSingle();
if (existing) {
  const { error } = await sb.from("profiles").update({ platform_role: "superadmin" }).eq("id", existing.id);
  if (error) { console.error(error.message); process.exit(1); }
  console.log(`La cuenta ${email} ya existía y ahora es superadministradora.`);
  process.exit(0);
}
// Contraseña temporal que cumple la política (mayúscula, minúscula, número, ≥ 10)
const password = `Hg${randomBytes(9).toString("base64url")}7a`;
const { data, error } = await sb.auth.admin.createUser({ email, password, email_confirm: true });
if (error || !data.user) { console.error(`No se pudo crear el usuario: ${error?.message}`); process.exit(1); }
const { error: e2 } = await sb.from("profiles").insert({ id: data.user.id, first_names: first, last_names: last, id_type: idType, id_number: idNumber, email, platform_role: "superadmin" });
if (e2) { await sb.auth.admin.deleteUser(data.user.id); console.error(`No se pudo crear el perfil: ${e2.message}`); process.exit(1); }
const { data: notice } = await sb.from("privacy_notices").select("id,version").eq("is_current", true).maybeSingle();
if (notice) await sb.from("privacy_acceptances").insert({ user_id: data.user.id, notice_id: notice.id, version: notice.version });
console.log(`Superadministrador creado: ${email}`);
console.log(`Contraseña temporal (se muestra una sola vez): ${password}`);
console.log("Al ingresar se le pedirá configurar la verificación en dos pasos. Cambie la contraseña después.");
