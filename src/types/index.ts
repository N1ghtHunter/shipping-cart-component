export type { ShipmentFormData } from "../utils/validation";

export interface CourierQuote {
  id: string;
  name: string;
  service: string;
  abbr: string;
  logoColor: string;
  logoTextColor: string;
  basePrice: number;
  tax: number;
  totalPrice: number;
  estimatedDays: string;
  cheapest?: boolean;
  fastest?: boolean;
}

export type QuoteStatus = "idle" | "loading" | "success" | "error" | "empty";

export interface QuoteState {
  status: QuoteStatus;
  quotes: CourierQuote[];
  error: string | null;
}
