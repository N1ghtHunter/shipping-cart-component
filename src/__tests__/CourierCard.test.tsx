import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CourierCard from '../components/CourierCard';
import { renderWithProviders } from '../test-utils/renderWithProviders';
import type { CourierQuote } from '../types';

const mockQuote: CourierQuote = {
  id: 'dhl',
  name: 'DHL Express',
  service: 'Express Worldwide',
  abbr: 'DHL',
  logoColor: '#FFCC00',
  logoTextColor: '#CC0000',
  basePrice: 285,
  tax: 42.75,
  totalPrice: 327.75,
  estimatedDays: '2–3',
  cheapest: false,
  fastest: true,
};

const cheapestQuote: CourierQuote = {
  ...mockQuote,
  id: 'aramex',
  name: 'Aramex',
  cheapest: true,
  fastest: false,
};

describe('CourierCard', () => {
  it('renders courier name and service', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.getByText('DHL Express')).toBeInTheDocument();
    expect(screen.getByText('Express Worldwide')).toBeInTheDocument();
  });

  it('renders total price correctly', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.getByText('EGP 327.75')).toBeInTheDocument();
  });

  it('shows base price and tax breakdown', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.getByText(/Base: EGP 285.00/)).toBeInTheDocument();
    expect(screen.getByText(/Tax: EGP 42.75/)).toBeInTheDocument();
  });

  it('shows Fastest badge when fastest=true', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.getByText('Fastest')).toBeInTheDocument();
  });

  it('does NOT show Cheapest badge when cheapest=false', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.queryByText('Cheapest')).not.toBeInTheDocument();
  });

  it('shows Cheapest badge when cheapest=true', () => {
    renderWithProviders(<CourierCard quote={cheapestQuote} />);
    expect(screen.getByText('Cheapest')).toBeInTheDocument();
  });

  it('renders estimated delivery timeline', () => {
    renderWithProviders(<CourierCard quote={mockQuote} />);
    expect(screen.getByText(/2–3 business days/)).toBeInTheDocument();
  });
});
