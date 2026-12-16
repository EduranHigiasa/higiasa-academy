import { NextResponse, type NextRequest } from "next/server";
import { readFileBytes, sniffMime, verifyLocalSignature, type Bucket } from "@/lib/storage";

const BUCKETS = ["evidencias", "logos", "comprobantes", "videos"];

// Descarga de archivos del driver local mediante enlace firmado y temporal (HMAC, 5 minutos)
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const b = q.get("b") ?? "", p = q.get("p") ?? "", e = q.get("e") ?? "", n = q.get("n") ?? "archivo", s = q.get("s") ?? "";
  if (!BUCKETS.includes(b) || !verifyLocalSignature(b, p, e, n, s)) {
    return NextResponse.json({ error: "Enlace inválido o expirado" }, { status: 403 });
  }
  const bytes = await readFileBytes(b as Bucket, p);
  if (!bytes) return NextResponse.json({ error: "Archivo no encontrado" }, { status: 404 });
  const mime = sniffMime(bytes) ?? "application/octet-stream";
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      "content-type": mime,
      "content-disposition": `${q.get("inline") ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(n)}`,
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
