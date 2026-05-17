import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#1558D6', light: '#E8F0FE', dark: '#0D3A8E' },
    success: { main: '#1E8449', light: '#E9F7EF' },
    warning: { main: '#D4860A', light: '#FEF3E2' },
    error:   { main: '#C0392B', light: '#FDEAEA' },
    background: { default: '#F1F0EC', paper: '#FFFFFF' },
    text: { primary: '#1A1A1A', secondary: '#6B6B68' },
  },
  typography: {
    fontFamily: '"DM Sans", "Inter", sans-serif',
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 500 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 1px 3px rgba(0,0,0,0.07)', border: '0.5px solid rgba(0,0,0,0.1)' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', fontWeight: 500 },
      },
    },
    MuiTextField: { defaultProps: { variant: 'outlined', size: 'small' } },
    MuiSelect:    { defaultProps: { size: 'small' } },
    MuiStepLabel: { styleOverrides: { label: { fontWeight: 500 } } },
  },
});
