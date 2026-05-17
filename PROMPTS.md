# PROMPTS.md — AI Usage Disclosure

This file documents how Claude (claude.ai) was used during implementation of the Fincart Quick Quote Engine.

---

## Prompts Used

### 1. Initial architecture planning
**Prompt:** "Read the Fincart Senior Frontend Engineer PDF brief and build the full React + TypeScript + MUI shipping calculator. Use React Hook Form + Zod for multi-step validation, useReducer + Context for quote state, and implement all 5 UI states (idle, loading, success, error, empty)."

**Used for:** Generating the full folder structure, component hierarchy, and initial scaffold.

---

### 2. Zod validation schemas
**Prompt:** "Write Zod schemas for a 3-step shipping form: step 1 origin (country required), step 2 destination (country must be a valid country code for international shipping), step 3 package (weight > 0, cannot be zero)."

**Used for:** `src/utils/validation.ts`

---

### 3. CourierCard component
**Prompt:** "Create a MUI CourierCard component that shows: courier logo/branding (colored box with abbreviation), base price vs tax breakdown, estimated delivery days, and conditionally renders Cheapest / Fastest MUI Chip badges."

**Used for:** `src/components/CourierCard.tsx`

---

### 4. README senior-level sections
**Prompt:** "Write the README section on how to handle an API error when the DHL rate service is down, and how to optimise bundle size for slow 3G connections in emerging markets. Include circuit breaker pattern, Promise.allSettled, MUI tree-shaking, code splitting, and Brotli."

**Used for:** `README.md` (initial draft; later aligned with actual implementation during remediation)

---

## Reviewer Note

All generated code was reviewed, understood, and where needed corrected or extended by the author. AI was used as a productivity accelerator, not a replacement for engineering judgment. Human decisions included using **Storybook 10** (official Vite 8 peer support) instead of `--legacy-peer-deps`, and aligning README claims with measured build output.
