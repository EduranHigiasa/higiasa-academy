import { describe, expect, it } from "vitest";
import { sniffMime, validateUpload } from "@/lib/storage";
import { fmtDate, fmtDateTime, ecToday } from "@/lib/time";

describe("validación de evidencias por firma del archivo", () => {
  it("detecta PDF, PNG y JPEG por contenido", () => {
    expect(sniffMime(Buffer.from("%PDF-1.7\n"))).toBe("application/pdf");
    expect(sniffMime(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe("image/png");
    expect(sniffMime(Buffer.from([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(sniffMime(Buffer.from("MZ ejecutable"))).toBeNull();
  });
  it("rechaza un ejecutable renombrado como PDF y archivos grandes", async () => {
    const fake = new File([Buffer.from("MZ\x90\x00 no es pdf")], "evidencia.pdf", { type: "application/pdf" });
    expect((await validateUpload(fake, { maxBytes: 5_000_000, allowed: ["application/pdf"], required: true })).ok).toBe(false);
    const big = new File([Buffer.concat([Buffer.from("%PDF-1.4\n"), Buffer.alloc(6_000_000)])], "g.pdf", { type: "application/pdf" });
    expect((await validateUpload(big, { maxBytes: 5_000_000, allowed: ["application/pdf"], required: true })).ok).toBe(false);
    const ok = new File([Buffer.from("%PDF-1.4\nhola")], "ok.pdf", { type: "application/pdf" });
    expect((await validateUpload(ok, { maxBytes: 5_000_000, allowed: ["application/pdf"], required: true })).ok).toBe(true);
  });
});

describe("zona horaria America/Guayaquil", () => {
  it("formatea en hora de Ecuador (UTC-5)", () => {
    expect(fmtDate("2027-01-01T03:00:00Z")).toBe("31/12/2026");
    expect(fmtDateTime("2026-12-16T17:30:00Z")).toContain("12:30");
  });
  it("ecToday devuelve AAAA-MM-DD", () => { expect(ecToday()).toMatch(/^\d{4}-\d{2}-\d{2}$/); });
});
