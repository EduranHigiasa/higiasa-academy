// Zona horaria oficial: America/Guayaquil (UTC-5, sin horario de verano)
export const TZ = "America/Guayaquil";
export function fmtDate(d: string | Date | null | undefined) {
  if (!d) return "—";
  const date = typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T12:00:00-05:00`) : new Date(d);
  return new Intl.DateTimeFormat("es-EC", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" }).format(date);
}
export function fmtDateTime(d: string | Date | null | undefined) {
  if (!d) return "—";
  return new Intl.DateTimeFormat("es-EC", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(d));
}
export function fmtLongDate(d: string | Date) {
  const date = typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(`${d}T12:00:00-05:00`) : new Date(d);
  return new Intl.DateTimeFormat("es-EC", { timeZone: TZ, day: "numeric", month: "long", year: "numeric" }).format(date);
}
/** Fecha de hoy en Ecuador, formato AAAA-MM-DD */
export function ecToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
export function ecYear(): number { return Number(ecToday().slice(0, 4)); }
export function daysUntil(date: string): number {
  const a = new Date(`${ecToday()}T00:00:00Z`).getTime();
  const b = new Date(`${date}T00:00:00Z`).getTime();
  return Math.round((b - a) / 86400000);
}
export function fmtHours(h: number | string | null | undefined) {
  const n = Number(h ?? 0);
  return `${n.toLocaleString("es-EC", { maximumFractionDigits: 2 })} h`;
}
export function fmtDuration(seconds: number) {
  const h = Math.floor(seconds / 3600), m = Math.floor((seconds % 3600) / 60);
  return h > 0 ? `${h} h ${m} min` : `${m} min`;
}
