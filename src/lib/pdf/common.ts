import "server-only";
import type { PDFFont } from "pdf-lib";
import { rgb } from "pdf-lib";

export const BRAND = rgb(0x5d / 255, 0x78 / 255, 0x7f / 255);
export const INK = rgb(0x1f / 255, 0x22 / 255, 0x23 / 255);
export const GREY = rgb(0x76 / 255, 0x76 / 255, 0x77 / 255);
export const LIGHT = rgb(0.95, 0.96, 0.965);

/** pdf-lib con fuentes estándar usa WinAnsi: se reemplazan caracteres no representables */
export function safe(text: string): string {
  return String(text ?? "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, "-").replace(/…/g, "...").replace(/[^\x20-\x7E\xA0-\xFF\n]/g, "");
}
export function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = safe(text).split(/\s+/);
  const lines: string[] = []; let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (font.widthOfTextAtSize(t, size) > maxWidth && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
