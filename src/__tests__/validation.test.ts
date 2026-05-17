import { describe, it, expect } from "vitest";
import { fullSchema, packageSchema, shipmentSchema } from "../utils/validation";

const validShipment = {
  originCountry: "EG",
  originCity: "Cairo",
  originPostal: "",
  originStreet: "",
  destCountry: "SA",
  destCity: "Riyadh",
  destPostal: "",
  destName: "Ahmed Ali",
  weight: 5,
  length: 0,
  width: 0,
  height: 0,
  declaredValue: 0,
};

describe("validation schemas", () => {
  it("accepts a valid full shipment", () => {
    expect(fullSchema.safeParse(validShipment).success).toBe(true);
  });

  it("rejects zero weight", () => {
    const result = packageSchema.safeParse({ ...validShipment, weight: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects weight above maximum", () => {
    const result = packageSchema.safeParse({ ...validShipment, weight: 501 });
    expect(result.success).toBe(false);
  });

  it("rejects partial dimensions on package step schema", () => {
    const result = packageSchema.safeParse({
      weight: 5,
      length: 10,
      width: 0,
      height: 0,
      declaredValue: 0,
    });
    expect(result.success).toBe(false);
  });

  it("allows partial dimensions while typing (resolver schema)", () => {
    const result = fullSchema.safeParse({
      ...validShipment,
      length: 10,
      width: 0,
      height: 0,
    });
    expect(result.success).toBe(true);
  });

  it("rejects partial dimensions on submit schema", () => {
    const result = shipmentSchema.safeParse({
      ...validShipment,
      length: 10,
      width: 0,
      height: 0,
    });
    expect(result.success).toBe(false);
  });

  it("rejects unsupported country codes", () => {
    const result = fullSchema.safeParse({
      ...validShipment,
      destCountry: "XX",
    });
    expect(result.success).toBe(false);
  });
});
