import type { Meta, StoryObj } from '@storybook/react';
import QuoteResults from './QuoteResults';
import type { CourierQuote } from '../types';

const sampleQuotes: CourierQuote[] = [
  {
    id: 'aramex',
    name: 'Aramex',
    service: 'Priority Express',
    abbr: 'ARX',
    logoColor: '#E84A2F',
    logoTextColor: '#fff',
    basePrice: 180,
    tax: 27,
    totalPrice: 207,
    estimatedDays: '3–5',
    cheapest: true,
  },
  {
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
    fastest: true,
  },
];

const meta: Meta<typeof QuoteResults> = {
  title: 'Components/QuoteResults',
  component: QuoteResults,
  tags: ['autodocs'],
  args: { onRetry: () => undefined },
};

export default meta;
type Story = StoryObj<typeof QuoteResults>;

export const Loading: Story = {
  args: { state: { status: 'loading', quotes: [], error: null } },
};

export const Success: Story = {
  args: { state: { status: 'success', quotes: sampleQuotes, error: null } },
};

export const Error: Story = {
  args: {
    state: {
      status: 'error',
      quotes: [],
      error: 'DHL rate service is unavailable. Please try again.',
    },
  },
};

export const Empty: Story = {
  args: { state: { status: 'empty', quotes: [], error: null } },
};
