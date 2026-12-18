// Registro de esquemas accesibles desde componentes cliente (no se pueden pasar esquemas como props)
import * as s from "./schemas";
export const schemas = {
  registration: s.registrationSchema, joinCompany: s.joinCompanySchema, login: s.loginSchema, forgot: s.forgotSchema,
  reset: s.resetSchema, company: s.companySchema, normativeRule: s.normativeRuleSchema, externalTraining: s.externalTrainingSchema,
  dataRequest: s.dataRequestSchema, dsrLookup: s.dsrLookupSchema, reason: s.reasonSchema, awareness: s.awarenessSchema, sutReport: s.sutReportSchema, settings: s.settingsSchema,
} as const;
export type SchemaName = keyof typeof schemas;
