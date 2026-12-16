import "server-only";
import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts } from "pdf-lib";
import type { MatrixRow } from "./company";
import { CONDITION_LABELS, LIGHT_LABELS, MEMBERSHIP_STATUS, SEX_LABELS, TOPIC_SHORT } from "./labels";
import { fmtDate, fmtDateTime } from "./time";
import { BRAND, GREY, INK, LIGHT, safe, wrap } from "./pdf/common";

export type Table = { title: string; subtitle: string; headers: string[]; rows: (string | number)[][] };
export type Mapping = { field_key: string; column_label: string; position: number; enabled: boolean };

const num = (v: unknown) => Number(Number(v ?? 0).toFixed(2));
/** Valor de cada campo disponible para la matriz de participantes */
export function matrixField(r: MatrixRow, key: string): string | number {
  const s = r.summary;
  switch (key) {
    case "id_type": return r.id_type === "cedula" ? "Cédula" : "Pasaporte";
    case "id_number": return r.id_number;
    case "last_names": return r.last_names;
    case "first_names": return r.first_names;
    case "email": return r.email;
    case "sex": return r.sex ? SEX_LABELS[r.sex] : "No informado";
    case "position": return r.job_position;
    case "department": return r.department;
    case "condition": return CONDITION_LABELS[r.member_condition] ?? r.member_condition;
    case "membership_status": return MEMBERSHIP_STATUS[r.membership_status];
    case "course_hours": return num(s.course_hours);
    case "external_hours": return num(s.external_hours);
    case "total_hours": return num(s.total_hours);
    case "planned_hours": return num(s.planned_hours);
    case "topics": return s.topics_covered.map((t) => TOPIC_SHORT[t] ?? t).join(" ");
    case "start_date": return s.started_at ? fmtDate(s.started_at) : "";
    case "end_date": return s.final_passed_at ? fmtDate(s.final_passed_at) : "";
    case "score": return s.final_score ?? "";
    case "certificate_code": return s.certificate_code ?? "";
    case "traffic_light": return LIGHT_LABELS[s.traffic_light] ?? s.traffic_light;
    default: return "";
  }
}
export const MATRIX_FIELDS = ["id_type", "id_number", "last_names", "first_names", "email", "sex", "position", "department", "condition", "membership_status",
  "course_hours", "external_hours", "total_hours", "planned_hours", "topics", "start_date", "end_date", "score", "certificate_code", "traffic_light"];

export function matrixTable(rows: MatrixRow[], mappings: Mapping[], title: string, subtitle: string): Table {
  const cols = mappings.filter((m) => m.enabled).sort((a, b) => a.position - b.position);
  return { title, subtitle, headers: cols.map((c) => c.column_label), rows: rows.map((r) => cols.map((c) => matrixField(r, c.field_key))) };
}

export function toCsv(t: Table): string {
  const esc = (v: string | number) => { const s = String(v ?? ""); return /[",;\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  // Protección contra inyección de fórmulas en hojas de cálculo
  const guard = (v: string | number) => typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
  return "\uFEFF" + [t.headers, ...t.rows.map((r) => r.map(guard))].map((r) => r.map(esc).join(",")).join("\r\n") + "\r\n";
}

export async function toXlsx(tables: Table[]): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "HIGIASA ACADEMY"; wb.created = new Date();
  for (const t of tables) {
    const ws = wb.addWorksheet(t.title.slice(0, 31).replace(/[\\/?*[\]:]/g, "-"));
    ws.addRow([t.title]).font = { bold: true, size: 13 };
    ws.addRow([t.subtitle]).font = { italic: true, color: { argb: "FF767677" } };
    ws.addRow([]);
    const h = ws.addRow(t.headers);
    h.font = { bold: true, color: { argb: "FFFFFFFF" } };
    h.eachCell((c) => { c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF5D787F" } }; c.alignment = { wrapText: true, vertical: "middle" }; });
    for (const r of t.rows) ws.addRow(r.map((v) => typeof v === "string" && /^[=+\-@]/.test(v) ? `'${v}` : v));
    t.headers.forEach((hd, i) => { ws.getColumn(i + 1).width = Math.min(40, Math.max(12, hd.length + 2, ...t.rows.map((r) => String(r[i] ?? "").length + 2))); });
    ws.views = [{ state: "frozen", ySplit: 4 }];
    ws.autoFilter = { from: { row: 4, column: 1 }, to: { row: 4, column: Math.max(1, t.headers.length) } };
  }
  return Buffer.from(await wb.xlsx.writeBuffer());
}

export async function toPdf(tables: Table[], footer: string): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const reg = await pdf.embedFont(StandardFonts.Helvetica), bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const W = 841.89, H = 595.28, M = 32;
  for (const t of tables) {
    const n = Math.max(1, t.headers.length);
    const size = n > 14 ? 6 : n > 9 ? 7 : 8.5;
    const colW = (W - 2 * M) / n;
    let page = pdf.addPage([W, H]); let y = H - M;
    const header = () => {
      page.drawText(safe(t.title), { x: M, y: y - 14, size: 14, font: bold, color: BRAND }); y -= 30;
      page.drawText(safe(t.subtitle), { x: M, y, size: 8.5, font: reg, color: GREY }); y -= 16;
      const lines = t.headers.map((h) => wrap(h, bold, size, colW - 4));
      const hh = Math.max(...lines.map((l) => l.length)) * (size + 2) + 6;
      page.drawRectangle({ x: M, y: y - hh, width: W - 2 * M, height: hh, color: LIGHT });
      lines.forEach((ls, i) => ls.forEach((l, j) => page.drawText(l, { x: M + i * colW + 2, y: y - 4 - (j + 1) * (size + 2) + 2, size, font: bold, color: INK })));
      y -= hh + 2;
    };
    header();
    for (const r of t.rows) {
      const cells = r.map((v) => wrap(String(v ?? ""), reg, size, colW - 4).slice(0, 4));
      const rh = Math.max(1, ...cells.map((c) => c.length)) * (size + 2) + 4;
      if (y - rh < M + 20) {
        page.drawText(safe(footer), { x: M, y: M - 12, size: 7, font: reg, color: GREY });
        page = pdf.addPage([W, H]); y = H - M; header();
      }
      cells.forEach((ls, i) => ls.forEach((l, j) => page.drawText(l, { x: M + i * colW + 2, y: y - (j + 1) * (size + 2), size, font: reg, color: INK })));
      y -= rh;
      page.drawLine({ start: { x: M, y: y + 1 }, end: { x: W - M, y: y + 1 }, thickness: 0.3, color: GREY, opacity: 0.4 });
    }
    if (t.rows.length === 0) page.drawText("Sin registros.", { x: M, y: y - 14, size: 9, font: reg, color: GREY });
    page.drawText(safe(footer), { x: M, y: M - 12, size: 7, font: reg, color: GREY });
  }
  return pdf.save();
}
export const generatedAt = () => `Generado el ${fmtDateTime(new Date())} (hora de Ecuador)`;
