// Validaciones de identificación ecuatoriana

/** Cédula: 10 dígitos, provincia 01-24 o 30, tercer dígito < 6, dígito verificador módulo 10 */
export function isValidCedula(value: string): boolean {
  if (!/^\d{10}$/.test(value)) return false;
  const prov = Number(value.slice(0, 2));
  if (!((prov >= 1 && prov <= 24) || prov === 30)) return false;
  const third = Number(value[2]);
  if (third >= 6) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let v = Number(value[i]) * (i % 2 === 0 ? 2 : 1);
    if (v > 9) v -= 9;
    sum += v;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === Number(value[9]);
}

/**
 * RUC: 13 dígitos con formato válido.
 * - Persona natural (tercer dígito 0-5): los 10 primeros forman una cédula válida; establecimiento ≥ 001.
 * - Entidad pública (6) y sociedad privada (9): provincia válida y establecimiento ≥ 001.
 * Nota: para sociedades no se exige el dígito verificador módulo 11, porque el SRI emite RUC nuevos que no lo cumplen
 * (PENDIENTE DE VALIDACIÓN contra el servicio oficial del SRI).
 */
export function isValidRuc(value: string): boolean {
  if (!/^\d{13}$/.test(value)) return false;
  const prov = Number(value.slice(0, 2));
  if (!((prov >= 1 && prov <= 24) || prov === 30)) return false;
  const third = Number(value[2]);
  const est = value.slice(10);
  if (est === "000") return false;
  if (third < 6) return isValidCedula(value.slice(0, 10));
  return third === 6 || third === 9;
}

export function isValidPassport(value: string): boolean {
  return /^[A-Z0-9]{5,20}$/.test(value);
}

export function maskId(value: string): string {
  if (value.length <= 4) return "*".repeat(value.length);
  return value.slice(0, 2) + "*".repeat(value.length - 4) + value.slice(-2);
}
