import { describe, expect, it } from "vitest";
import { execSync } from "node:child_process";
import { service, signIn, participant } from "./helpers";

describe("12. Los datos persisten tras reiniciar los servicios", () => {
  it("detiene y vuelve a iniciar PostgreSQL, Auth y PostgREST sin perder datos", async () => {
    const s = service();
    const { count: before } = await s.from("certificates").select("id", { count: "exact", head: true });
    const { data: audit } = await s.from("audit_log").select("id").order("id", { ascending: false }).limit(1).single();
    expect(before).toBeGreaterThan(0);
    execSync("bash local-stack/stop.sh && bash local-stack/start.sh", { stdio: "ignore", timeout: 120_000 });
    // esperar a que el gateway responda
    for (let i = 0; i < 40; i++) {
      const ok = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/health`).then((r) => r.ok).catch(() => false);
      if (ok) break; await new Promise((r) => setTimeout(r, 500));
    }
    await new Promise((r) => setTimeout(r, 1500));
    const s2 = service();
    const { count: after } = await s2.from("certificates").select("id", { count: "exact", head: true });
    expect(after).toBe(before);
    const { data: audit2 } = await s2.from("audit_log").select("id").eq("id", audit!.id).single();
    expect(audit2!.id).toBe(audit!.id);
    await expect(signIn(participant(1))).resolves.toBeTruthy();
  });
});
