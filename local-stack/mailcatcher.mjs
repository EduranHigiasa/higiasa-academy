// Buzón SMTP local: captura los correos de Supabase Auth (verificación, recuperación).
// NO envía correos reales. Consulta: http://localhost:54324
import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";
import http from "node:http";
import { mkdirSync, writeFileSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const DIR = process.env.MAIL_DIR || ".local-stack/mail";
mkdirSync(DIR, { recursive: true });

new SMTPServer({
  authOptional: true, disabledCommands: ["STARTTLS", "AUTH"], logger: false,
  onData(stream, _session, cb) {
    simpleParser(stream).then((m) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      writeFileSync(join(DIR, `${id}.json`), JSON.stringify({ id, to: m.to?.text, subject: m.subject, html: m.html, text: m.text, date: new Date().toISOString() }));
      cb();
    }).catch(cb);
  },
}).listen(Number(process.env.SMTP_PORT || 54325), () => console.log("SMTP local en :54325"));

const list = () => readdirSync(DIR).filter((f) => f.endsWith(".json")).sort().reverse().map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")));
http.createServer((req, res) => {
  if (req.url?.startsWith("/messages") && req.method === "DELETE") {
    for (const f of readdirSync(DIR)) rmSync(join(DIR, f));
    res.writeHead(204); return res.end();
  }
  if (req.url?.startsWith("/messages")) {
    const to = new URL(req.url, "http://x").searchParams.get("to");
    const items = list().filter((m) => !to || (m.to || "").toLowerCase().includes(to.toLowerCase()));
    res.writeHead(200, { "content-type": "application/json" }); return res.end(JSON.stringify(items));
  }
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html><meta charset="utf-8"><title>Buzón local</title><body style="font-family:sans-serif;max-width:900px;margin:auto"><h1>Buzón local (no envía correos reales)</h1>${list().map((m) => `<details><summary><b>${esc(m.subject)}</b> → ${esc(m.to)} · ${esc(m.date)}</summary><iframe sandbox style="width:100%;height:400px" srcdoc="${esc(m.html || m.text)}"></iframe></details>`).join("")}</body>`);
}).listen(Number(process.env.MAIL_HTTP_PORT || 54324), () => console.log("Buzón web en :54324"));
