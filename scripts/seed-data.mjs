// Datos FICTICIOS de prueba. Ninguna persona, empresa, RUC o cédula corresponde a la realidad.
export const DEMO_PASSWORD = "Demo#Higiasa2026"; // solo entorno local de pruebas

// Genera una cédula ecuatoriana ficticia con dígito verificador válido
export function cedula(seed) {
  const base = ("17" + String(seed % 6) + String(100000 + ((seed * 7919) % 900000))).slice(0, 9);
  const d = base.split("").map(Number);
  let s = 0;
  for (let i = 0; i < 9; i++) { let v = d[i] * (i % 2 === 0 ? 2 : 1); if (v > 9) v -= 9; s += v; }
  return base + String((10 - (s % 10)) % 10);
}

export const companies = [
  { id: "11111111-1111-4111-8111-111111111111", legal_name: "Petroandes Servicios S.A. (ficticia)", ruc: "1790011223001", city: "Quito",
    responsible: "Gabriela Torres Ponce", code: "EMP-PETRO-2026", plan2026: 20, plan2025: 40 },
  { id: "22222222-2222-4222-8222-222222222222", legal_name: "Metalmecánica del Pichincha Cía. Ltda. (ficticia)", ruc: "1790099887001", city: "Sangolquí",
    responsible: "Diego Almeida Ruiz", code: "EMP-METAL-2026", plan2026: 10, plan2025: 40 },
];
export const revokedCode = { id: "33333333-3333-4333-8333-333333333333", company_id: companies[0].id, code: "EMP-PETRO-REVOC" };

const uid = (k) => `aaaaaaaa-0000-4000-8000-${String(k).padStart(12, "0")}`;
export const superadmin = { id: uid(1), email: "superadmin@higiasa-academy.test", first: "Sofía", last: "Mena Andrade", cedula: cedula(11) };
export const admins = [
  { id: uid(2), email: "admin.petroandes@higiasa-academy.test", first: "Gabriela", last: "Torres Ponce", cedula: cedula(12), company: 0 },
  { id: uid(3), email: "admin.metalmecanica@higiasa-academy.test", first: "Diego", last: "Almeida Ruiz", cedula: cedula(13), company: 1 },
];
const P = (k, first, last, sex, position, department, condition, company, status) =>
  ({ id: uid(100 + k), email: `participante${k}@higiasa-academy.test`, first, last, sex, position, department, condition, company, status, cedula: cedula(200 + k) });
export const participants = [
  P(1, "Andrea", "Villacís Mora", "mujer", "Supervisora de seguridad industrial", "HSE", "trabajador", 0, "aprobado"),
  P(2, "Carlos", "Guamán Tapia", "hombre", "Operador de planta", "Operaciones", "trabajador", 0, "aprobado"),
  P(3, "María José", "Cevallos Ruiz", "mujer", "Gerente General", "Gerencia", "representante_legal", 0, "aprobado"),
  P(4, "Jorge", "Paredes León", "hombre", "Miembro del directorio", "Directorio", "directorio", 0, "aprobado"),
  P(5, "Lucía", "Chiriboga Vela", null, "Analista de nómina", "Talento Humano", "trabajador", 0, "pendiente"),
  P(6, "Pedro", "Salazar Ortiz", "hombre", "Técnico de mantenimiento", "Mantenimiento", "trabajador", 0, "pendiente"),
  P(7, "Verónica", "Ayala Benítez", "mujer", "Jefa de producción", "Producción", "trabajador", 1, "aprobado"),
  P(8, "Luis", "Quishpe Caiza", "hombre", "Soldador", "Producción", "trabajador", 1, "aprobado"),
  P(9, "Fernanda", "Rivadeneira Paz", "prefiero_no_informar", "Presidenta del directorio", "Directorio", "directorio", 1, "aprobado"),
  P(10, "Ricardo", "Endara Vinueza", "hombre", "Bodeguero", "Logística", "trabajador", 1, "pendiente"),
];
