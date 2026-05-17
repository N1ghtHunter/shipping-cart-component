import { describe, it, expect } from "vitest";
import { quoteReducer, initialQuoteState } from "../context/quoteReducer";
import type { CourierQuote } from "../types";

const sampleQuote: CourierQuote = {
  id: "dhl",
  name: "DHL",
  service: "Express",
  abbr: "DHL",
  logoColor: "#000",
  logoTextColor: "#fff",
  basePrice: 100,
  tax: 15,
  totalPrice: 115,
  estimatedDays: "2–3",
};

describe("quoteReducer", () => {
  it("sets loading on FETCH_START", () => {
    const next = quoteReducer(initialQuoteState, { type: "FETCH_START" });
    expect(next.status).toBe("loading");
    expect(next.error).toBeNull();
  });

  it("sets success quotes on FETCH_SUCCESS", () => {
    const next = quoteReducer(initialQuoteState, {
      type: "FETCH_SUCCESS",
      payload: [sampleQuote],
    });
    expect(next.status).toBe("success");
    expect(next.quotes).toHaveLength(1);
  });

  it("sets error on FETCH_ERROR", () => {
    const next = quoteReducer(initialQuoteState, {
      type: "FETCH_ERROR",
      payload: "Service down",
    });
    expect(next.status).toBe("error");
    expect(next.error).toBe("Service down");
    expect(next.quotes).toHaveLength(0);
  });

  it("resets to idle on RESET", () => {
    const loaded = quoteReducer(initialQuoteState, {
      type: "FETCH_SUCCESS",
      payload: [sampleQuote],
    });
    const next = quoteReducer(loaded, { type: "RESET" });
    expect(next).toEqual(initialQuoteState);
  });
});
