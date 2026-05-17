import { ThemeProvider, CssBaseline, Box, Container, Typography } from '@mui/material';
import { theme } from './theme';
import { QuoteProvider } from './context/QuoteProvider';
import ShippingCalculator from './components/ShippingCalculator';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
        <Container maxWidth="lg">
          <Box mb={4}>
            <Typography variant="h5" fontWeight={700} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Box component="span" sx={{ color: 'primary.main' }}>fin</Box>cart.io
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Quick Quote — find the best courier for your shipment in seconds
            </Typography>
          </Box>
          <QuoteProvider>
            <ErrorBoundary>
              <ShippingCalculator />
            </ErrorBoundary>
          </QuoteProvider>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
