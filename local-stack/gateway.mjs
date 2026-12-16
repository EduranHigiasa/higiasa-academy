// Puerta de enlace local equivalente a Kong en Supabase: enruta /auth/v1 y /rest/v1.
import http from "node:http";

const PORT = Number(process.env.GATEWAY_PORT || 54321);
const routes = [
  { prefix: "/auth/v1", target: { host: "127.0.0.1", port: 9999 } },
  { prefix: "/rest/v1", target: { host: "127.0.0.1", port: 54330 } },
];
const allowedOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

function cors(res, origin) {
  if (origin && (origin === allowedOrigin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type, prefer, range, accept-profile, content-profile, x-supabase-api-version");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Expose-Headers", "content-range, x-supabase-api-version");
  }
}

http.createServer((req, res) => {
  cors(res, req.headers.origin);
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  const route = routes.find((r) => req.url === r.prefix || req.url.startsWith(r.prefix + "/") || req.url.startsWith(r.prefix + "?"));
  if (!route) { res.writeHead(404, { "content-type": "application/json" }); return res.end('{"message":"no route"}'); }
  const path = req.url.slice(route.prefix.length) || "/";
  const headers = { ...req.headers, host: `${route.target.host}:${route.target.port}` };
  const upstream = http.request({ ...route.target, method: req.method, path, headers }, (up) => {
    const h = { ...up.headers };
    res.writeHead(up.statusCode || 502, h);
    up.pipe(res);
  });
  upstream.on("error", (e) => { res.writeHead(502, { "content-type": "application/json" }); res.end(JSON.stringify({ message: "upstream error", detail: e.message })); });
  req.pipe(upstream);
}).listen(PORT, () => console.log(`gateway escuchando en :${PORT}`));
