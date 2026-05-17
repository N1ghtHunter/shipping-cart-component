import type { Meta, StoryObj } from '@storybook/react';
import CourierCard from './CourierCard';
import type { CourierQuote } from '../types';

const baseQuote: CourierQuote = {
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
};

const meta: Meta<typeof CourierCard> = {
  title: 'Components/CourierCard',
  component: CourierCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CourierCard>;

export const Default: Story = {
  args: { quote: baseQuote },
};

export const Cheapest: Story = {
  args: { quote: { ...baseQuote, id: 'aramex', name: 'Aramex', cheapest: true } },
};

export const Fastest: Story = {
  args: { quote: { ...baseQuote, fastest: true } },
};

export const CheapestAndFastest: Story = {
  args: { quote: { ...baseQuote, cheapest: true, fastest: true } },
};
