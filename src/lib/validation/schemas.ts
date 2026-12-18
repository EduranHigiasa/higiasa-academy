// Esquemas Zod compartidos por cliente y servidor
import { z } from "zod";
import { isValidCedula, isValidPassport, isValidRuc } from "./ec";

const txt = (min: number, max: number, label: string) =>
  z.string().trim().min(min, `${label}: mínimo ${min} caracteres`).max(max, `${label}: máximo ${max} caracteres`);

export const passwordSchema = z.string()
  .min(10, "La contraseña debe tener al menos 10 caracteres")
  .max(72, "Máximo 72 caracteres")
  .regex(/[a-z]/, "Incluya al menos una letra minúscula")
  .regex(/[A-Z]/, "Incluya al menos una letra mayúscula")
  .regex(/[0-9]/, "Incluya al menos un número");

export const CONDITIONS = ["trabajador", "directorio", "representante_legal", "otro"] as const;
export const SEXES = ["mujer", "hombre", "prefiero_no_informar"] as const;
export const DSR_REQUEST_TYPES = ["acceso", "rectificacion", "actualizacion", "eliminacion", "oposicion", "portabilidad", "suspension", "no_automatizadas", "revocar_sexo"] as const;
export const TOPICS = ["a", "b", "c", "d", "complementario"] as const;

export const membershipFields = {
  position: txt(2, 120, "Cargo"),
  department: txt(2, 120, "Área/departamento"),
  sex: z.union([z.enum(SEXES), z.literal("")]).optional().default(""),
  condition: z.enum(CONDITIONS, { message: "Seleccione su condición" }),
  registration_code: z.string().trim().toUpperCase().regex(/^[A-Z0-9-]{8,32}$/, "Código de registro con formato inválido"),
  ruc: z.string().trim().refine((v) => v === "" || isValidRuc(v), "RUC inválido (13 dígitos)").optional().default(""),
};

/** Declaración obligatoria de lectura del aviso (art. 12) y autorización opcional del dato de sexo (art. 8 LOPDP). */
export const privacyFields = {
  privacy_accepted: z.literal("on", { message: "Debe declarar que leyó el aviso de protección de datos personales" }),
  privacy_version: z.string().min(1),
  notice_hash: z.string().regex(/^[0-9a-f]{64}$/, "Falta revisar el aviso de protección de datos"),
  sex_consent: z.union([z.literal("on"), z.literal("")]).optional().default(""),
};

/** Ejecuta un refinamiento solo si los campos indicados no tienen errores propios. */
function fieldsOk(keys: string[]) {
  return (p: { issues: { path?: PropertyKey[] }[] }) => !p.issues.some((i) => keys.includes(String(i.path?.[0])));
}

export const registrationSchema = z.object({
  first_names: txt(2, 100, "Nombres"),
  last_names: txt(2, 100, "Apellidos"),
  id_type: z.enum(["cedula", "pasaporte"], { message: "Seleccione el tipo de identificación" }),
  id_number: z.string().trim().toUpperCase(),
  email: z.string().trim().toLowerCase().email("Correo electrónico inválido").max(200),
  password: passwordSchema,
  password_confirm: z.string(),
  ...privacyFields,
  ...membershipFields,
})
  // Las validaciones cruzadas se ejecutan aunque otros campos tengan errores (para mostrar todos los mensajes a la vez)
  .refine((d) => d.id_type !== "cedula" || isValidCedula(String(d.id_number ?? "")), { path: ["id_number"], message: "Cédula inválida (verifique los 10 dígitos)", when: fieldsOk(["id_type", "id_number"]) })
  .refine((d) => d.id_type !== "pasaporte" || isValidPassport(String(d.id_number ?? "")), { path: ["id_number"], message: "Pasaporte inválido (5 a 20 letras o números)", when: fieldsOk(["id_type", "id_number"]) })
  .refine((d) => d.password === d.password_confirm, { path: ["password_confirm"], message: "Las contraseñas no coinciden", when: fieldsOk(["password_confirm"]) })
  .refine((d) => !d.id_number || !String(d.password ?? "").includes(String(d.id_number)), { path: ["password"], message: "La contraseña no puede contener su número de identificación", when: fieldsOk(["id_number"]) });

export const joinCompanySchema = z.object({ ...privacyFields, ...membershipFields });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Correo electrónico inválido"),
  password: z.string().min(1, "Ingrese su contraseña"),
});
export const forgotSchema = z.object({ email: z.string().trim().toLowerCase().email("Correo electrónico inválido") });
export const resetSchema = z.object({ password: passwordSchema, password_confirm: z.string() })
  .refine((d) => d.password === d.password_confirm, { path: ["password_confirm"], message: "Las contraseñas no coinciden" });

export const companySchema = z.object({
  legal_name: txt(3, 200, "Razón social"),
  ruc: z.string().trim().refine(isValidRuc, "RUC inválido: 13 dígitos, provincia y establecimiento válidos"),
  city: txt(2, 80, "Ciudad"),
  responsible: txt(3, 150, "Administrador responsable"),
  period_year: z.coerce.number().int().min(2025).max(2100),
  planned_hours: z.coerce.number().min(10, "Mínimo 10 horas").max(40, "Máximo 40 horas"),
});

export const normativeRuleSchema = z.object({
  period_year: z.coerce.number().int().min(2025).max(2100),
  min_hours: z.coerce.number().positive("Debe ser mayor que 0").max(200),
  max_hours: z.union([z.literal(""), z.coerce.number().positive().max(200)]).optional(),
  execution_start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  execution_end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  report_deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  legal_basis: txt(5, 2000, "Fundamento"),
  source: txt(3, 2000, "Fuente"),
  effective_date: z.string().optional().default(""),
  verification_status: z.enum(["verificado", "pendiente_validacion"]),
  notes: z.string().max(4000).optional().default(""),
  topic_a: z.string().optional(), topic_b: z.string().optional(), topic_c: z.string().optional(), topic_d: z.string().optional(),
}).refine((d) => d.execution_end >= d.execution_start, { path: ["execution_end"], message: "Debe ser posterior al inicio" })
  .refine((d) => d.report_deadline >= d.execution_end, { path: ["report_deadline"], message: "El plazo de reporte debe ser posterior al fin del periodo" })
  .refine((d) => d.max_hours === "" || d.max_hours === undefined || Number(d.max_hours) >= d.min_hours, { path: ["max_hours"], message: "Debe ser ≥ horas mínimas" });

export const externalTrainingSchema = z.object({
  membership_id: z.string().uuid().optional(),
  name: txt(3, 200, "Nombre de la capacitación"),
  provider: txt(2, 200, "Entidad o instructor"),
  execution_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  duration_hours: z.coerce.number().positive("Debe ser mayor que 0").max(40, "Máximo 40 horas por actividad"),
  modality: z.enum(["presencial", "virtual", "hibrida"], { message: "Seleccione la modalidad" }),
  source_type: z.enum(["plataforma_mdt", "plan_igualdad", "protocolo_acoso", "presencial_empresa", "otra"], { message: "Seleccione el origen" }),
  topics: z.array(z.enum(TOPICS)).min(1, "Seleccione al menos un literal o tema"),
});

export const EVIDENCE_TYPES = ["application/pdf", "image/jpeg", "image/png"] as const;
// 4 MB: compatible con el límite del cuerpo de las solicitudes en Vercel (≈4,5 MB)
export const MAX_EVIDENCE_BYTES = 4 * 1024 * 1024;

export const dataRequestSchema = z.object({
  full_name: txt(3, 200, "Nombre completo"),
  email: z.string().trim().toLowerCase().email("Correo electrónico inválido"),
  request_type: z.enum(DSR_REQUEST_TYPES, { message: "Seleccione el derecho" }),
  details: txt(10, 4000, "Detalle"),
  company_code: z.string().trim().toUpperCase().optional().default(""),
  company_id: z.string().optional().default(""),
}).refine((d) => d.company_id !== "" || /^[A-Z0-9-]{8,32}$/.test(d.company_code), { path: ["company_code"], message: "Ingrese el código de registro de su empresa" });

export const dsrLookupSchema = z.object({
  request_number: z.string().trim().toUpperCase().regex(/^SOL-\d{4}-\d{6}$/, "Número de solicitud con formato SOL-AAAA-000000"),
  email: z.string().trim().toLowerCase().email("Correo electrónico inválido"),
});

export const reasonSchema = z.object({ reason: txt(5, 1000, "Motivo") });

export const awarenessSchema = z.object({
  name: txt(3, 200, "Nombre de la acción"),
  action_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida"),
  channel: txt(2, 120, "Canal"),
  audience: txt(2, 200, "Destinatarios"),
  description: z.string().max(2000).optional().default(""),
});

export const sutReportSchema = z.object({
  status: z.enum(["borrador", "presentado", "observado"]),
  submitted_on: z.string().optional().default(""),
  responsible_name: z.string().trim().max(150).optional().default(""),
  procedure_number: z.string().trim().max(80).optional().default(""),
  notes: z.string().max(2000).optional().default(""),
}).superRefine((d, ctx) => {
  if (d.status !== "borrador") {
    if (!d.submitted_on) ctx.addIssue({ code: "custom", path: ["submitted_on"], message: "Indique la fecha de presentación" });
    if (!d.responsible_name) ctx.addIssue({ code: "custom", path: ["responsible_name"], message: "Indique el responsable" });
    if (!d.procedure_number) ctx.addIssue({ code: "custom", path: ["procedure_number"], message: "Indique el número de trámite" });
  }
});

export const settingsSchema = z.object({
  passing_score: z.coerce.number().min(0).max(100),
  max_attempts: z.coerce.number().int().min(1).max(10),
  module_question_count: z.coerce.number().int().min(1).max(50),
  final_question_count: z.coerce.number().int().min(1).max(100),
  inactivity_minutes: z.coerce.number().int().min(1).max(120),
  min_reflection_chars: z.coerce.number().int().min(0).max(2000),
  randomize_order: z.string().optional(),
  require_admin_mfa: z.string().optional(),
  allow_pending_course_access: z.string().optional(),
  registration_period: z.union([z.literal(""), z.coerce.number().int().min(2025).max(2100)]).optional(),
});

export type FieldErrors = Record<string, string>;
export function zodErrors(err: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const i of err.issues) { const k = i.path.join(".") || "_"; if (!out[k]) out[k] = i.message; }
  return out;
}
/** Convierte FormData a objeto; los campos repetidos (checkbox múltiples) se convierten en arreglo */
export function formToObject(fd: FormData, arrayKeys: string[] = []): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const k of new Set(Array.from(fd.keys()))) {
    const all = fd.getAll(k).filter((v) => typeof v === "string");
    o[k] = arrayKeys.includes(k) ? all : all[0];
  }
  for (const k of arrayKeys) if (!(k in o)) o[k] = [];
  return o;
}
