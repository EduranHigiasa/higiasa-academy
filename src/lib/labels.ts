export const TOPIC_LABELS: Record<string, string> = {
  a: "a) Derechos y obligaciones laborales de mujeres y hombres",
  b: "b) Igualdad de género",
  c: "c) Erradicación de la violencia y no discriminación laboral",
  d: "d) Igualdad de oportunidades, inclusión y conciliación laboral y familiar",
  complementario: "Igualdad salarial y trabajo de igual valor (complementario)",
};
export const TOPIC_SHORT: Record<string, string> = { a: "a)", b: "b)", c: "c)", d: "d)", complementario: "Compl." };
export const CONDITION_LABELS: Record<string, string> = {
  trabajador: "Trabajador/a", directorio: "Miembro del directorio", representante_legal: "Representante legal", otro: "Otro participante",
};
export const SEX_LABELS: Record<string, string> = { mujer: "Mujer", hombre: "Hombre", otro: "Otro", prefiero_no_decir: "Prefiero no decir" };
export const MEMBERSHIP_STATUS: Record<string, string> = { pendiente: "Pendiente de aprobación", aprobado: "Aprobado", rechazado: "Rechazado" };
export const PROGRESS_STATUS: Record<string, string> = { sin_iniciar: "Sin iniciar", en_progreso: "En progreso", completo: "Completó" };
export const EXT_STATUS: Record<string, string> = { enviada: "Enviada", validada: "Validada", rechazada: "Rechazada" };
export const EXT_SOURCE: Record<string, string> = {
  plataforma_mdt: "Plataforma gratuita del Ministerio", plan_igualdad: "Plan de Igualdad", protocolo_acoso: "Protocolo de prevención de discriminación, violencia y acoso",
  presencial_empresa: "Capacitación presencial de la empresa", otra: "Otra",
};
export const MODALITY: Record<string, string> = { presencial: "Presencial", virtual: "Virtual", hibrida: "Híbrida" };
export const LIGHT_LABELS: Record<string, string> = { verde: "Cumple horas y temas", amarillo: "En curso dentro del plazo", rojo: "No cumple al cierre del periodo" };
export const DSR_TYPES: Record<string, string> = { acceso: "Acceso", rectificacion: "Rectificación", eliminacion: "Eliminación", oposicion: "Oposición", portabilidad: "Portabilidad" };
