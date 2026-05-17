import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  fetchQuotes,
  MAX_BILLABLE_WEIGHT_KG,
  MOCK_FETCH_DELAY_MS,
} from "../utils/quoteService";
import type { ShipmentFormData } from "../types";

const baseShipment: ShipmentFormData = {
  originCountry: "EG",
  originCity: "Cairo",
  originPostal: "",
  originStreet: "",
  destCountry: "SA",
  destCity: "Riyadh",
  destPostal: "",
  destName: "Ahmed",
  weight: 5,
  length: 0,
  width: 0,
  height: 0,
  declaredValue: 0,
};

describe("fetchQuotes", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns priced quotes sorted by total", async () => {
    const promise = fetchQuotes(baseShipment);
    await vi.advanceTimersByTimeAsync(MOCK_FETCH_DELAY_MS);
    const quotes = await promise;

    expect(quotes.length).toBeGreaterThan(0);
    expect(quotes[0].totalPrice).toBeLessThanOrEqual(
      quotes[quotes.length - 1].totalPrice,
    );
    expect(quotes.some((q) => q.cheapest)).toBe(true);
    expect(quotes.some((q) => q.fastest)).toBe(true);
  });

  it("returns empty array when weight exceeds billable limit", async () => {
    const promise = fetchQuotes({
      ...baseShipment,
      weight: MAX_BILLABLE_WEIGHT_KG + 1,
    });
    const quotes = await promise;
    expect(quotes).toEqual([]);
  });

  it("returns partial results when one courier fails", async () => {
    const promise = fetchQuotes({
      ...baseShipment,
      destCountry: "US",
      weight: 85,
    });
    await vi.advanceTimersByTimeAsync(MOCK_FETCH_DELAY_MS);
    const quotes = await promise;

    expect(quotes.length).toBeGreaterThan(0);
    expect(quotes.every((q) => q.id !== "dhl")).toBe(true);
  });

  it("throws on invalid shipment input", async () => {
    const invalid = { ...baseShipment, weight: -1 };
    await expect(fetchQuotes(invalid)).rejects.toThrow();
  });
});
