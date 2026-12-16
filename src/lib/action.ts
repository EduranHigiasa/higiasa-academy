import type { FieldErrors } from "./validation/schemas";
export type ActionResult = { ok?: boolean; message?: string; errors?: FieldErrors; data?: Record<string, unknown> } | null;
export const fail = (message: string, errors?: FieldErrors): ActionResult => ({ ok: false, message, errors });
export const done = (message?: string, data?: Record<string, unknown>): ActionResult => ({ ok: true, message, data });
/** Traduce errores de PostgreSQL/PostgREST a mensajes para la persona usuaria */
export function dbMessage(err: { message?: string; code?: string } | null | undefined): string {
  if (!err) return "Error desconocido";
  if (err.code === "P0001" && err.message) return err.message;
  if (err.code === "23505") return "El registro ya existe (duplicado).";
  if (err.code === "23514") return "Los datos no cumplen las reglas de validación.";
  if (err.code === "42501") return "No autorizado para esta operación.";
  return err.message && err.message.length < 200 ? err.message : "No se pudo completar la operación.";
}
