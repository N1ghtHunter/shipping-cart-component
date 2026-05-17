import { Box, Grid, Typography, Button, Alert, AlertTitle } from '@mui/material';
import { RefreshIcon, LocalShippingOutlinedIcon } from '../icons';
import CourierCard from './CourierCard';
import CourierCardSkeleton from './CourierCardSkeleton';
import { QuoteState } from '../types';
import { MAX_BILLABLE_WEIGHT_KG } from '../utils/quoteService';

interface Props { state: QuoteState; onRetry: () => void }

export default function QuoteResults({ state, onRetry }: Readonly<Props>) {
  if (state.status === 'idle') return null;

  return (
    <Box mt={3} aria-live="polite">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h6" fontSize={16}>
            {state.status === 'loading' && 'Finding best rates…'}
            {state.status === 'success' && `${state.quotes.length} couriers found`}
            {state.status === 'error' && 'Quote retrieval failed'}
            {state.status === 'empty' && 'No couriers available'}
          </Typography>
          {state.status === 'loading' && (
            <Typography variant="caption" color="text.secondary">Contacting couriers…</Typography>
          )}
          {state.status === 'success' && (
            <Typography variant="caption" color="text.secondary">Sorted by price</Typography>
          )}
        </Box>
      </Box>

      {state.status === 'loading' && (
        <Grid container spacing={2}>
          {[1, 2, 3, 4].map((n) => (
            <Grid item xs={12} sm={6} key={`skeleton-${n}`}>
              <CourierCardSkeleton />
            </Grid>
          ))}
        </Grid>
      )}

      {state.status === 'success' && (
        <Grid container spacing={2}>
          {state.quotes.map((q) => (
            <Grid item xs={12} sm={6} key={q.id}>
              <CourierCard quote={q} />
            </Grid>
          ))}
        </Grid>
      )}

      {state.status === 'error' && (
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          <AlertTitle>Service unavailable</AlertTitle>
          {state.error ?? 'Could not reach courier APIs. Please try again.'}
          <Box mt={1.5}>
            <Button
              size="small"
              variant="contained"
              color="error"
              startIcon={<RefreshIcon />}
              onClick={onRetry}
            >
              Try again
            </Button>
          </Box>
        </Alert>
      )}

      {state.status === 'empty' && (
        <Box
          sx={{
            textAlign: 'center',
            py: 5,
            px: 3,
            borderRadius: 2,
            border: '0.5px solid',
            borderColor: 'divider',
            bgcolor: 'background.default',
          }}
        >
          <LocalShippingOutlinedIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1.5 }} aria-hidden />
          <Typography variant="subtitle2" mb={0.5}>No couriers available for this shipment</Typography>
          <Typography variant="caption" color="text.secondary">
            Try a different destination or reduce package weight (max {MAX_BILLABLE_WEIGHT_KG} kg for available rates).
          </Typography>
        </Box>
      )}
    </Box>
  );
}
