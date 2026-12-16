import { describe, expect, it } from "vitest";
import { totp } from "../totp";

describe("TOTP de pruebas (vectores RFC 6238, SHA-1)", () => {
  it("coincide con los vectores oficiales", () => {
    const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"; // "12345678901234567890"
    expect(totp(secret, 59_000)).toBe("287082");
    expect(totp(secret, 1111111109_000)).toBe("081804");
    expect(totp(secret, 2000000000_000)).toBe("279037");
  });
});
