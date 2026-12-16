import { describe, expect, it } from "vitest";
import { isValidCedula, isValidPassport, isValidRuc, maskId } from "@/lib/validation/ec";

describe("cédula ecuatoriana (módulo 10)", () => {
  it("acepta cédulas con dígito verificador correcto", () => {
    expect(isValidCedula("1710034065")).toBe(true);
    expect(isValidCedula("0926687856")).toBe(true);
  });
  it("rechaza dígito verificador incorrecto, provincia o longitud inválidas", () => {
    expect(isValidCedula("1710034066")).toBe(false);
    expect(isValidCedula("2510034065")).toBe(false); // provincia 25
    expect(isValidCedula("171003406")).toBe(false);
    expect(isValidCedula("17A0034065")).toBe(false);
    expect(isValidCedula("1770034065")).toBe(false); // tercer dígito ≥ 6
  });
});

describe("RUC", () => {
  it("acepta RUC de sociedad privada y persona natural", () => {
    expect(isValidRuc("1790011223001")).toBe(true);
    expect(isValidRuc("1710034065001")).toBe(true);
  });
  it("rechaza establecimiento 000, longitud y persona natural con cédula inválida", () => {
    expect(isValidRuc("1790011223000")).toBe(false);
    expect(isValidRuc("179001122300")).toBe(false);
    expect(isValidRuc("1710034066001")).toBe(false);
    expect(isValidRuc("9990011223001")).toBe(false);
  });
});

describe("pasaporte y enmascarado", () => {
  it("valida pasaportes alfanuméricos", () => {
    expect(isValidPassport("AB123456")).toBe(true);
    expect(isValidPassport("A1")).toBe(false);
    expect(isValidPassport("AB-12345")).toBe(false);
  });
  it("enmascara la identificación", () => {
    expect(maskId("1710034065")).toBe("17******65");
    expect(maskId("123")).toBe("***");
  });
});
