# CLAUDE.md — Guía para continuar el desarrollo

- Proyecto: HIGIASA ACADEMY (Next.js 15 + Supabase). Lea PLAN.md y TASKS.md antes de trabajar; actualice TASKS.md al terminar.
- Idioma de la interfaz y documentación: español de Ecuador. Zona horaria: America/Guayaquil (`src/lib/time.ts`).
- Stack local sin Docker: `npm run stack:start` / `npm run stack:stop`; base: `npm run db:reset` (migraciones + semilla).
- Migraciones: `supabase/migrations/*.sql` (orden por nombre). Nunca edite una migración ya aplicada en producción: cree una nueva.
- Semilla: `supabase/seed.sql` se genera con `npm run seed:build` a partir de `content/curso/*.json` y `scripts/seed-data.mjs`.
- RLS obligatorio en toda tabla nueva. Las respuestas correctas (`questions.correct_index`) nunca se envían al navegador: la calificación ocurre en `submit_attempt()` (SECURITY DEFINER).
- Reglas normativas: no invente artículos, multas ni plazos. Lo no confirmado se marca "PENDIENTE DE VALIDACIÓN JURÍDICA" (ver REQUISITOS_LEGALES.md).
- Distinga en la UI requisito legal vs. política interna (componente `<RequirementBadge kind="legal|interna" />`).
- No enviar correos reales, no publicar en Vercel ni contratar servicios sin autorización del usuario.
- Pruebas: `npm test` (unitarias), `npm run test:integration` (RLS/servidor contra la BD local), `npm run test:e2e` (Playwright).
