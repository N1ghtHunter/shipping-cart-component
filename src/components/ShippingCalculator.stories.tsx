import type { Meta, StoryObj } from '@storybook/react';
import { QuoteProvider } from '../context/QuoteProvider';
import ShippingCalculator from './ShippingCalculator';

const meta: Meta<typeof ShippingCalculator> = {
  title: 'Pages/ShippingCalculator',
  component: ShippingCalculator,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <QuoteProvider>
        <Story />
      </QuoteProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ShippingCalculator>;

export const Default: Story = {};
