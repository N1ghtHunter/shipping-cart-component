import type { CourierQuote, QuoteState } from "../types";

export type QuoteAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: CourierQuote[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "FETCH_EMPTY" }
  | { type: "RESET" };

export const initialQuoteState: QuoteState = {
  status: "idle",
  quotes: [],
  error: null,
};

export function quoteReducer(
  state: QuoteState,
  action: QuoteAction,
): QuoteState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, status: "loading", error: null };
    case "FETCH_SUCCESS":
      return { status: "success", quotes: action.payload, error: null };
    case "FETCH_ERROR":
      return { status: "error", quotes: [], error: action.payload };
    case "FETCH_EMPTY":
      return { status: "empty", quotes: [], error: null };
    case "RESET":
      return initialQuoteState;
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}
