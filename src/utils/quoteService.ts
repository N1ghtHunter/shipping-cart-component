import type { CourierQuote, ShipmentFormData } from "../types";
import { shipmentSchema } from "./validation";
import { addMoney, roundMoney } from "./money";

export const TAX_RATE = 0.15;
export const MOCK_FETCH_DELAY_MS = 2000;
export const MAX_BILLABLE_WEIGHT_KG = 100;

const COURIER_BASE_RATES: Record<string, number> = {
  dhl: 52,
  aramex: 36,
  fedex: 58,
  ups: 49,
};

const COURIERS_DB: Omit<
  CourierQuote,
  "basePrice" | "tax" | "totalPrice" | "cheapest" | "fastest"
>[] = [
  {
    id: "dhl",
    name: "DHL Express",
    service: "Express Worldwide",
    abbr: "DHL",
    logoColor: "#FFCC00",
    logoTextColor: "#CC0000",
    estimatedDays: "2–3",
  },
  {
    id: "aramex",
    name: "Aramex",
    service: "Priority Express",
    abbr: "ARX",
    logoColor: "#E84A2F",
    logoTextColor: "#fff",
    estimatedDays: "3–5",
  },
  {
    id: "fedex",
    name: "FedEx",
    service: "International Priority",
    abbr: "FDX",
    logoColor: "#FF6800",
    logoTextColor: "#fff",
    estimatedDays: "2–4",
  },
  {
    id: "ups",
    name: "UPS",
    service: "Worldwide Expedited",
    abbr: "UPS",
    logoColor: "#351C15",
    logoTextColor: "#FFB500",
    estimatedDays: "3–4",
  },
];

function calcPrice(
  weight: number,
  baseRate: number,
): { base: number; tax: number; total: number } {
  const base = roundMoney(weight * baseRate);
  const tax = roundMoney(base * TAX_RATE);
  return { base, tax, total: addMoney(base, tax) };
}

function parseEstimatedDays(range: string): number {
  const match = new RegExp(/\d+/).exec(range);
  return match ? Number.parseInt(match[0], 10) : 999;
}

export function validateShipmentInput(
  data: ShipmentFormData,
): ShipmentFormData {
  return shipmentSchema.parse(data);
}

async function fetchCourierQuote(
  courier: (typeof COURIERS_DB)[number],
  data: ShipmentFormData,
): Promise<CourierQuote> {
  await new Promise((res) => setTimeout(res, MOCK_FETCH_DELAY_MS));

  if (courier.id === "dhl" && data.destCountry === "US" && data.weight > 80) {
    throw new Error("DHL rate service is unavailable. Please try again.");
  }

  const baseRate = COURIER_BASE_RATES[courier.id] ?? 50;
  const { base, tax, total } = calcPrice(data.weight, baseRate);
  return { ...courier, basePrice: base, tax, totalPrice: total };
}

function applyBadges(quotes: CourierQuote[]): CourierQuote[] {
  if (quotes.length === 0) return quotes;

  const cheapestId = [...quotes].sort((a, b) => a.totalPrice - b.totalPrice)[0]
    .id;
  const fastestId = [...quotes].sort(
    (a, b) =>
      parseEstimatedDays(a.estimatedDays) - parseEstimatedDays(b.estimatedDays),
  )[0].id;

  return quotes.map((q) => ({
    ...q,
    cheapest: q.id === cheapestId,
    fastest: q.id === fastestId,
  }));
}

export async function fetchQuotes(
  data: ShipmentFormData,
): Promise<CourierQuote[]> {
  const validated = validateShipmentInput(data);

  if (validated.weight > MAX_BILLABLE_WEIGHT_KG) {
    return [];
  }

  const results = await Promise.allSettled(
    COURIERS_DB.map((courier) => fetchCourierQuote(courier, validated)),
  );

  const fulfilled = results
    .filter(
      (r): r is PromiseFulfilledResult<CourierQuote> =>
        r.status === "fulfilled",
    )
    .map((r) => r.value);

  if (fulfilled.length === 0) {
    const firstRejection = results.find(
      (r): r is PromiseRejectedResult => r.status === "rejected",
    );
    throw (
      firstRejection?.reason ??
      new Error("All courier rate services are unavailable.")
    );
  }

  return applyBadges(fulfilled.sort((a, b) => a.totalPrice - b.totalPrice));
}
