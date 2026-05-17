import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QuoteProvider } from '../context/QuoteProvider';
import ShippingCalculator from '../components/ShippingCalculator';

describe('ShippingCalculator', () => {
  it('renders without invalid element type errors', () => {
    render(
      <QuoteProvider>
        <ShippingCalculator />
      </QuoteProvider>,
    );
    expect(screen.getByText(/Origin details/i)).toBeInTheDocument();
  });
});
