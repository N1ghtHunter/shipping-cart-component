import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
  FORM_STEPS,
  STEP_COUNT,
  fullSchema,
  type ShipmentFormData,
} from "../utils/validation";
import { applyZodErrors } from "../utils/zodFormErrors";

export { STEP_COUNT };

export function useShipmentForm() {
  const [step, setStep] = useState(0);

  const form = useForm<ShipmentFormData>({
    resolver: zodResolver(fullSchema),
    mode: "onChange",
    defaultValues: {
      originCountry: "",
      originCity: "",
      originPostal: "",
      originStreet: "",
      destCountry: "",
      destCity: "",
      destPostal: "",
      destName: "",
      weight: 0,
      length: 0,
      width: 0,
      height: 0,
      declaredValue: 0,
    },
  });

  async function nextStep() {
    const { schema, fields } = FORM_STEPS[step];
    const values = form.getValues();
    const partialValues = Object.fromEntries(
      fields.map((key) => [key, values[key]]),
    ) as Record<(typeof fields)[number], unknown>;

    const result = schema.safeParse(partialValues);
    if (!result.success) {
      applyZodErrors(form, result.error, fields);
      return false;
    }

    fields.forEach((name) => form.clearErrors(name));

    if (step < STEP_COUNT - 1) setStep((s) => s + 1);
    return true;
  }

  function prevStep() {
    if (step > 0) setStep((s) => s - 1);
  }

  return {
    form,
    step,
    setStep,
    nextStep,
    prevStep,
    isLastStep: step === STEP_COUNT - 1,
  };
}
