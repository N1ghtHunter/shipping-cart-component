import { createContext } from "react";
import type { Dispatch } from "react";
import type { QuoteState } from "../types";
import type { QuoteAction } from "./quoteReducer";

export interface QuoteContextValue {
  state: QuoteState;
  dispatch: Dispatch<QuoteAction>;
}

export const QuoteContext = createContext<QuoteContextValue | null>(null);
