import "server-only";
import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve, sep } from "node:path";
import { createAdminClient } from "../supabase/admin";

export type Bucket = "evidencias" | "logos" | "comprobantes" | "videos";
const DRIVER = process.env.STORAGE_DRIVER === "supabase" ? "supabase" : "local";
const ROOT = resolve(process.env.LOCAL_STORAGE_DIR || "./.local-stack/storage");
const URL_TTL_SECONDS = 300; // enlaces temporales de 5 minutos

/** Detecta el tipo real del archivo por su firma (no se confía en la extensión ni en el tipo declarado). */
export function sniffMime(buf: Buffer): "application/pdf" | "image/png" | "image/jpeg" | null {
  if (buf.length >= 5 && buf.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  return null;
}
const EXT: Record<string, string> = { "application/pdf": "pdf", "image/png": "png", "image/jpeg": "jpg" };

export type ValidatedFile = { buffer: Buffer; mime: "application/pdf" | "image/png" | "image/jpeg"; name: string; size: number };

export async function validateUpload(file: unknown, opts: { maxBytes: number; allowed: readonly string[]; required?: boolean }):
  Promise<{ ok: true; file: ValidatedFile | null } | { ok: false; error: string }> {
  if (!(file instanceof File) || file.size === 0) {
    return opts.required ? { ok: false, error: "Adjunte el archivo de evidencia" } : { ok: true, file: null };
  }
  if (file.size > opts.maxBytes) return { ok: false, error: `El archivo supera el tamaño máximo (${Math.round(opts.maxBytes / 1048576)} MB)` };
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = sniffMime(buffer);
  if (!mime || !opts.allowed.includes(mime)) return { ok: false, error: "Tipo de archivo no permitido (solo PDF, JPG o PNG)" };
  const name = file.name.replace(/[^\w.\- áéíóúñÁÉÍÓÚÑ]/g, "_").slice(0, 120) || `archivo.${EXT[mime]}`;
  return { ok: true, file: { buffer, mime, name, size: file.size } };
}

function safeLocalPath(bucket: Bucket, path: string) {
  if (path.includes("..") || path.startsWith("/")) throw new Error("Ruta inválida");
  const full = resolve(join(ROOT, bucket, path));
  if (!full.startsWith(ROOT + sep)) throw new Error("Ruta inválida");
  return full;
}

/** Guarda un archivo validado y devuelve su ruta interna: <prefix>/<uuid>.<ext> */
export async function putFile(bucket: Bucket, prefix: string, file: ValidatedFile): Promise<string> {
  const path = `${prefix}/${randomUUID()}.${EXT[file.mime]}`;
  if (DRIVER === "supabase") {
    const { error } = await createAdminClient().storage.from(bucket).upload(path, file.buffer, { contentType: file.mime, upsert: false });
    if (error) throw new Error(`No se pudo guardar el archivo: ${error.message}`);
  } else {
    const full = safeLocalPath(bucket, path);
    await mkdir(dirname(full), { recursive: true });
    await writeFile(full, file.buffer, { mode: 0o600 });
  }
  return path;
}

export async function readFileBytes(bucket: Bucket, path: string): Promise<Buffer | null> {
  try {
    if (DRIVER === "supabase") {
      const { data, error } = await createAdminClient().storage.from(bucket).download(path);
      if (error || !data) return null;
      return Buffer.from(await data.arrayBuffer());
    }
    return await readFile(safeLocalPath(bucket, path));
  } catch { return null; }
}

function sign(payload: string) {
  const secret = process.env.FILE_URL_SIGNING_SECRET;
  if (!secret) throw new Error("Falta FILE_URL_SIGNING_SECRET");
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

/** Enlace de descarga temporal. Llamar SOLO después de verificar que el usuario puede ver el registro. */
export async function signedUrl(bucket: Bucket, path: string, downloadName?: string): Promise<string> {
  if (DRIVER === "supabase") {
    const { data, error } = await createAdminClient().storage.from(bucket).createSignedUrl(path, URL_TTL_SECONDS, { download: downloadName ?? true });
    if (error || !data) throw new Error("No se pudo generar el enlace");
    return data.signedUrl;
  }
  const exp = Math.floor(Date.now() / 1000) + URL_TTL_SECONDS;
  const n = downloadName ?? "archivo";
  const sig = sign(`${bucket}|${path}|${exp}|${n}`);
  return `/api/files?b=${bucket}&p=${encodeURIComponent(path)}&e=${exp}&n=${encodeURIComponent(n)}&s=${sig}`;
}

export function verifyLocalSignature(bucket: string, path: string, exp: string, name: string, sig: string): boolean {
  if (!/^\d+$/.test(exp) || Number(exp) < Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(sign(`${bucket}|${path}|${exp}|${name}`));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
