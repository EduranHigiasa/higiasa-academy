import { describe, expect, it } from "vitest";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { PDFDocument } from "pdf-lib";
import { certificatePdf, certificateQrPng, verifyUrlFor, type CertificateRow } from "@/lib/pdf/certificate";

const cert: CertificateRow = {
  code: "HA-2026-ABCDEF1234", full_name: "Persona Ficticia de Prueba", id_masked: "17******65", course_title: "Capacitación en Igualdad Salarial",
  modality: "Virtual asincrónica", hours: 10, start_date: "2026-03-01", end_date: "2026-03-20", score: 92, topics: ["a", "b", "c", "d", "complementario"],
  period_year: 2026, company_name: "Empresa Ficticia S.A.", company_ruc: "1790011223001", status: "valido", issued_at: "2026-03-20T15:00:00Z",
  issuer: { issuer_name: "HIGIASA S.A.", issuer_ruc: null, issuer_logo_path: null, signer_name: "Firmante Ficticio", signer_title: "Responsable", show_company_logo: false, company_logo_path: null,
    legend: "Este certificado acredita la participación en una capacitación del empleador. No constituye certificación del Ministerio de Trabajo y Desarrollo Humano." },
};

describe("8. QR del certificado", () => {
  it("el QR decodifica la URL pública de verificación del código", async () => {
    const url = verifyUrlFor("https://academy.ejemplo.test/", cert.code);
    expect(url).toBe("https://academy.ejemplo.test/verificar/HA-2026-ABCDEF1234");
    const png = PNG.sync.read(await certificateQrPng(url));
    const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
    expect(decoded?.data).toBe(url);
  });

  it("genera un PDF A4 horizontal de una página", async () => {
    const bytes = await certificatePdf(cert, "https://academy.ejemplo.test");
    const doc = await PDFDocument.load(bytes);
    expect(doc.getPageCount()).toBe(1);
    const { width, height } = doc.getPage(0).getSize();
    expect(Math.round(width)).toBe(842); expect(Math.round(height)).toBe(595);
    expect(doc.getTitle()).toBe("Certificado HA-2026-ABCDEF1234");
  });
});
