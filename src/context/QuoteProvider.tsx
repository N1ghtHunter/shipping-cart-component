import { useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { quoteReducer, initialQuoteState } from './quoteReducer';
import { QuoteContext } from './quoteContextState';

export function QuoteProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [state, dispatch] = useReducer(quoteReducer, initialQuoteState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}
