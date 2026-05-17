# Fincart — Quick Quote Engine

A shipping calculator built with **React**, **TypeScript**, and **Material UI (MUI)**.

## Getting Started

```bash
npm install
npm run dev        # app at http://localhost:5173
npm run storybook  # component docs at http://localhost:6006
npm run test
npm run build
npm run build-storybook
```

## Project Structure

```
src/
├── components/
│   ├── steps/             # StepOrigin, StepDestination, StepPackage
│   ├── CourierCard.tsx
│   ├── QuoteResults.tsx
│   ├── SidebarSummary.tsx
│   └── ShippingCalculator.tsx
├── context/QuoteContext.tsx   # centralized state (useReducer)
├── hooks/useShipmentForm.ts   # React Hook Form + Zod
├── constants/countries.ts
├── theme/index.ts
├── types/index.ts
├── utils/
│   ├── validation.ts          # Zod schemas per step
│   ├── quoteService.ts        # mock courier API (Promise.allSettled)
│   ├── money.ts
│   └── formHelpers.ts
├── stories/                   # Storybook (*.stories.tsx)
└── __tests__/
```

## API Error Handling Strategy

The mock `fetchQuotes` service mirrors a production multi-courier flow:

1. **`Promise.allSettled`** — each courier is fetched in parallel; one failure does not abort the batch.
2. **Partial success** — if at least one courier returns a rate, the UI shows available quotes (e.g. DHL may fail for heavy US shipments while others succeed).
3. **Total failure** — if every courier rejects, a single error is surfaced with retry in `QuoteResults`.
4. **Input validation** — `fullSchema` is enforced at the service boundary before any mock API call.

**Roadmap (not yet implemented):** per-courier unavailable cards, exponential backoff (`p-retry`), circuit breaker, and structured observability (Sentry/Datadog).

## Bundle Size Optimisation for Slow 3G

Current production build (measured with `npm run build`):

| Asset | Size |
|-------|------|
| Main JS (gzip) | ~164 KB |
| HTML | ~0.27 KB |

MUI v5 dominates the bundle; a **&lt; 120 KB gzip** initial JS target is aspirational without further splitting or a lighter component library.

**Implemented / recommended:**

1. **MUI tree-shaking** — import components and icons individually (already done).
2. **Code splitting** — lazy-load `QuoteResults` after first quote request (roadmap).
3. **Brotli** on CDN — typically ~25% smaller than gzip at deploy time.
4. **Font subsetting** and `preconnect` for external fonts.

Performance targets (FCP &lt; 2s, LCP &lt; 3s on slow 3G) should be validated with Lighthouse after deploy; they are goals, not guaranteed by the current single-chunk build.

## Storybook

Component showcase lives in `src/**/*.stories.tsx`. Run `npm run storybook` to browse `CourierCard`, `QuoteResults` (all UI states), and the full `ShippingCalculator` page.
