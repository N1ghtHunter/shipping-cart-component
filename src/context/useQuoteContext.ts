import { useContext } from "react";
import { QuoteContext } from "./quoteContextState";

export function useQuoteContext() {
  const ctx = useContext(QuoteContext);
  if (!ctx)
    throw new Error("useQuoteContext must be used inside QuoteProvider");
  return ctx;
}
