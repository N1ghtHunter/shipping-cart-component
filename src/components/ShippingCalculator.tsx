import type { SubmitEvent } from 'react';
import { Box, Card, CardContent, Grid, Stepper, Step, StepLabel, Button, Divider, LinearProgress } from '@mui/material';
import { ArrowBackIcon, ArrowForwardIcon, SearchIcon } from '../icons';
import { useShipmentForm, STEP_COUNT } from '../hooks/useShipmentForm';
import { useQuoteContext } from '../context/useQuoteContext';
import { fetchQuotes } from '../utils/quoteService';
import { shipmentSchema } from '../utils/validation';
import { applyZodErrors } from '../utils/zodFormErrors';
import { getErrorMessage } from '../utils/errors';
import StepOrigin from './steps/StepOrigin';
import StepDestination from './steps/StepDestination';
import StepPackage from './steps/StepPackage';
import SidebarSummary from './SidebarSummary';
import QuoteResults from './QuoteResults';

const STEP_LABELS = ['Origin', 'Destination', 'Package'];

export default function ShippingCalculator() {
  const { form, step, nextStep, prevStep, isLastStep } = useShipmentForm();
  const { state, dispatch } = useQuoteContext();

  const handleSearch = async () => {
    const parsed = shipmentSchema.safeParse(form.getValues());
    if (!parsed.success) {
      applyZodErrors(form, parsed.error);
      return;
    }

    dispatch({ type: 'FETCH_START' });
    try {
      const quotes = await fetchQuotes(parsed.data);
      if (quotes.length === 0) dispatch({ type: 'FETCH_EMPTY' });
      else dispatch({ type: 'FETCH_SUCCESS', payload: quotes });
    } catch (err: unknown) {
      dispatch({ type: 'FETCH_ERROR', payload: getErrorMessage(err) });
    }
  };

  const handleNext = async () => {
    const ok = await nextStep();
    if (ok && isLastStep) await handleSearch();
  };

  const onFormSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (isLastStep) void handleSearch();
    else void handleNext();
  };

  return (
    <Box component="form" onSubmit={onFormSubmit} noValidate>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            {state.status === 'loading' && <LinearProgress aria-label="Loading quotes" />}
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Stepper activeStep={step} sx={{ mb: 3 }} aria-label="Shipment form progress">
                {STEP_LABELS.map((label) => (
                  <Step key={label} sx={{paddingInline: { xs: 0, sm: 2 }}}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
              <Box minHeight={260}>
                {step === 0 && <StepOrigin form={form} />}
                {step === 1 && <StepDestination form={form} />}
                {step === 2 && <StepPackage form={form} />}
              </Box>
              <Divider sx={{ my: 2.5 }} />
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Button
                  type="button"
                  variant="outlined"
                  size="small"
                  startIcon={<ArrowBackIcon />}
                  onClick={prevStep}
                  disabled={step === 0}
                >
                  Back
                </Button>
                <Box sx={{ fontSize: 12, color: 'text.secondary' }} aria-live="polite">
                  Step {step + 1} of {STEP_COUNT}
                </Box>
                <Button
                  type="submit"
                  variant="contained"
                  size="small"
                  endIcon={isLastStep ? <SearchIcon /> : <ArrowForwardIcon />}
                >
                  {isLastStep ? 'Get quotes' : 'Next'}
                </Button>
              </Box>
            </CardContent>
          </Card>
          <QuoteResults state={state} onRetry={handleSearch} />
        </Grid>
        <Grid item xs={12} md={4}>
          <SidebarSummary control={form.control} />
        </Grid>
      </Grid>
    </Box>
  );
}
