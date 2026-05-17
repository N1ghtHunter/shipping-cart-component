import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Alert, AlertTitle, Box, Button } from '@mui/material';

interface Props { children: ReactNode }
interface State { hasError: boolean; message: string }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Calculator error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box py={4}>
          <Alert severity="error">
            <AlertTitle>Something went wrong</AlertTitle>
            {this.state.message || 'An unexpected error occurred.'}
            <Box mt={1.5}>
              <Button size="small" variant="outlined" onClick={() => this.setState({ hasError: false, message: '' })}>
                Try again
              </Button>
            </Box>
          </Alert>
        </Box>
      );
    }
    return this.props.children;
  }
}
