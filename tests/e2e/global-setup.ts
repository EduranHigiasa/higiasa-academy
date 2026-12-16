import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

// Base limpia con datos ficticios + un participante con el curso completo (escenario del certificado).
export default async function setup() {
  rmSync(".local-stack/test-mfa-secrets.json", { force: true });
  execSync("node scripts/build-seed.mjs && node scripts/db.mjs reset", { stdio: "inherit" });
  const h = await import("../integration/helpers");
  const p1 = await h.signIn(h.participant(1));
  await h.completeCourse(p1, h.mem(1));
  const su = await h.signInMfa(h.SUPER);
  for (const m of await h.moduleIds()) await h.rpc(su, "approve_module", { p_module: m, p_approve: true });
  const r = await h.rpc<{ issued: boolean }>(p1, "issue_certificate", { p_membership: h.mem(1) });
  if (!r.issued) throw new Error("No se pudo preparar el certificado de prueba");
  await fetch("http://localhost:54324/messages", { method: "DELETE" }).catch(() => undefined);
}
