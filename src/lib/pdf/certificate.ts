import "server-only";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import QRCode from "qrcode";
import { readFileBytes, sniffMime } from "../storage";
import { fmtLongDate } from "../time";
import { TOPIC_LABELS } from "../labels";
import { BRAND, GREY, INK, LIGHT, safe, wrap } from "./common";

export type CertificateRow = {
  code: string; full_name: string; id_masked: string; course_title: string; modality: string; hours: number; start_date: string; end_date: string;
  score: number; topics: string[]; period_year: number; company_name: string; company_ruc: string; status: string; issued_at: string;
  issuer: { issuer_name: string; issuer_ruc: string | null; issuer_logo_path: string | null; signer_name: string | null; signer_title: string | null; legend: string; show_company_logo: boolean; company_logo_path: string | null };
};

/** URL pública de verificación codificada en el QR del certificado. */
export function verifyUrlFor(siteUrl: string, code: string): string {
  return `${siteUrl.replace(/\/$/, "")}/verificar/${encodeURIComponent(code)}`;
}
export function certificateQrPng(url: string): Promise<Buffer> {
  return QRCode.toBuffer(url, { errorCorrectionLevel: "M", margin: 1, width: 300, color: { dark: "#263235", light: "#ffffff" } });
}

export async function certificatePdf(c: CertificateRow, siteUrl: string): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificado ${c.code}`); pdf.setAuthor(safe(c.issuer.issuer_name)); pdf.setSubject(safe(c.course_title));
  const page = pdf.addPage([841.89, 595.28]); // A4 horizontal
  const { width: W, height: H } = page.getSize();
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const center = (t: string, y: number, size: number, f = reg, color = INK) => {
    const s = safe(t); page.drawText(s, { x: (W - f.widthOfTextAtSize(s, size)) / 2, y, size, font: f, color });
  };

  // Marco
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: rgb(1, 1, 1) });
  page.drawRectangle({ x: 18, y: 18, width: W - 36, height: H - 36, borderColor: BRAND, borderWidth: 2 });
  page.drawRectangle({ x: 26, y: 26, width: W - 52, height: H - 52, borderColor: BRAND, borderWidth: 0.5, opacity: 0.5 });
  page.drawRectangle({ x: 18, y: H - 30, width: W - 36, height: 12, color: BRAND });

  // Logotipos (solo si fueron cargados; nunca se inventan ni deforman: se escalan proporcionalmente)
  async function logo(path: string | null, x: number, alignRight: boolean) {
    if (!path) return false;
    const bytes = await readFileBytes("logos", path);
    if (!bytes) return false;
    const mime = sniffMime(bytes);
    const img = mime === "image/png" ? await pdf.embedPng(bytes) : mime === "image/jpeg" ? await pdf.embedJpg(bytes) : null;
    if (!img) return false;
    const scale = Math.min(140 / img.width, 54 / img.height);
    const w = img.width * scale, h = img.height * scale;
    page.drawImage(img, { x: alignRight ? x - w : x, y: H - 50 - h, width: w, height: h });
    return true;
  }
  const hasIssuerLogo = await logo(c.issuer.issuer_logo_path, 50, false);
  if (!hasIssuerLogo) page.drawText(safe(c.issuer.issuer_name), { x: 50, y: H - 75, size: 16, font: bold, color: BRAND });
  if (c.issuer.show_company_logo) await logo(c.issuer.company_logo_path, W - 50, true);

  let y = H - 128;
  center("CERTIFICADO DE PARTICIPACIÓN", y, 26, bold, BRAND); y -= 24;
  center(`${c.issuer.issuer_name}${c.issuer.issuer_ruc ? ` · RUC ${c.issuer.issuer_ruc}` : ""}`, y, 11, reg, GREY); y -= 26;
  center("certifica que", y, 12, reg, GREY); y -= 30;
  center(c.full_name.toUpperCase(), y, 24, bold); y -= 20;
  center(`con identificación ${c.id_masked}, de ${c.company_name} (RUC ${c.company_ruc}),`, y, 11, reg, INK); y -= 22;
  center("participó y aprobó el curso", y, 12, reg, GREY); y -= 22;
  for (const line of wrap(c.course_title.toUpperCase(), bold, 14, W - 200)) { center(line, y, 14, bold, BRAND); y -= 18; }
  y -= 8;

  // Detalles
  const details: [string, string][] = [
    ["Modalidad", c.modality], ["Horas acreditadas", `${Number(c.hours).toLocaleString("es-EC")} horas`],
    ["Inicio", fmtLongDate(c.start_date)], ["Finalización", fmtLongDate(c.end_date)],
    ["Calificación", `${Number(c.score).toLocaleString("es-EC")}/100`], ["Periodo imputado", String(c.period_year)],
  ];
  const boxW = (W - 140) / 6;
  details.forEach(([k, v], i) => {
    const x = 70 + i * boxW;
    page.drawRectangle({ x: x + 3, y: y - 34, width: boxW - 6, height: 38, color: LIGHT });
    const ks = safe(k), vs = safe(v);
    page.drawText(ks, { x: x + (boxW - reg.widthOfTextAtSize(ks, 8)) / 2, y: y - 10, size: 8, font: reg, color: GREY });
    page.drawText(vs, { x: x + (boxW - bold.widthOfTextAtSize(vs, 9.5)) / 2, y: y - 25, size: 9.5, font: bold, color: INK });
  });
  y -= 52;
  const topicText = "Temas cubiertos (art. 3 AM MDT-2025-006 reformado): " + c.topics.map((t) => TOPIC_LABELS[t] ?? t).join("; ");
  for (const line of wrap(topicText, reg, 8.5, W - 160)) { center(line, y, 8.5, reg, INK); y -= 11; }

  // Firma: espacio reservado (no se simulan firmas ni sellos)
  const sx = 70, sy = 92;
  page.drawRectangle({ x: sx, y: sy, width: 230, height: 46, borderColor: GREY, borderWidth: 0.5, borderDashArray: [3, 3] });
  page.drawText("Espacio para firma electrónica autorizada", { x: sx + 8, y: sy + 19, size: 8, font: reg, color: GREY });
  page.drawLine({ start: { x: sx, y: sy - 6 }, end: { x: sx + 230, y: sy - 6 }, thickness: 0.7, color: INK });
  page.drawText(safe(c.issuer.signer_name ?? ""), { x: sx, y: sy - 20, size: 10, font: bold, color: INK });
  page.drawText(safe(c.issuer.signer_title ?? ""), { x: sx, y: sy - 33, size: 9, font: reg, color: GREY });

  // QR de verificación
  const verifyUrl = verifyUrlFor(siteUrl, c.code);
  const qr = await certificateQrPng(verifyUrl);
  const qrImg = await pdf.embedPng(qr);
  page.drawImage(qrImg, { x: W - 70 - 92, y: 60, width: 92, height: 92 });
  const codeTxt = safe(`Código: ${c.code}`);
  page.drawText(codeTxt, { x: W - 70 - bold.widthOfTextAtSize(codeTxt, 9), y: 48, size: 9, font: bold, color: INK });
  const urlTxt = safe(verifyUrl);
  page.drawText(urlTxt, { x: W - 70 - reg.widthOfTextAtSize(urlTxt, 6.5), y: 38, size: 6.5, font: reg, color: GREY });

  // Leyenda obligatoria
  for (const [i, line] of wrap(c.issuer.legend, reg, 7.5, 380).entries()) page.drawText(line, { x: sx, y: 46 - i * 9, size: 7.5, font: reg, color: GREY });

  if (c.status !== "valido") {
    page.drawText("REVOCADO", { x: W / 2 - 200, y: H / 2 - 60, size: 110, font: bold, color: rgb(0.75, 0.1, 0.1), opacity: 0.18, rotate: degrees(20) });
  }
  return pdf.save();
}
