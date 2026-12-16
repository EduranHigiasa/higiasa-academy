import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

// Restaura la base local a la semilla ficticia antes de las pruebas (solo local).
export default async function setup() {
  rmSync(".local-stack/test-mfa-secrets.json", { force: true });
  execSync("node scripts/build-seed.mjs && node scripts/db.mjs reset", { stdio: "inherit" });
}
