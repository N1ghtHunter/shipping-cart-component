import { Card, CardContent, Box, Typography, Chip, Divider } from '@mui/material';
import { LocalShippingOutlinedIcon, AccessTimeOutlinedIcon } from '../icons';
import { CourierQuote } from '../types';

interface Props { quote: CourierQuote }

export default function CourierCard({ quote }: Readonly<Props>) {
  const badgeLabels: string[] = [];
  if (quote.cheapest) badgeLabels.push('Cheapest');
  if (quote.fastest) badgeLabels.push('Fastest');

  return (
    <Card
      aria-label={`${quote.name} quote, ${quote.totalPrice.toFixed(2)} EGP total${badgeLabels.length ? `, ${badgeLabels.join(', ')}` : ''}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: '0 4px 16px rgba(0,0,0,0.10)' },
        border: quote.cheapest ? '1.5px solid' : '0.5px solid rgba(0,0,0,0.1)',
        borderColor: quote.cheapest ? 'primary.main' : undefined,
      }}
    >
      <CardContent sx={{ p: 2, flexGrow: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
          <Box
            role="img"
            aria-label={`${quote.name} logo`}
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: quote.logoColor,
              color: quote.logoTextColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 12,
              letterSpacing: '-0.5px',
              flexShrink: 0,
            }}
          >
            {quote.abbr}
          </Box>
          <Box display="flex" gap={0.5} flexWrap="wrap" justifyContent="flex-end" aria-label="Quote badges">
            {quote.cheapest && (
              <Chip
                label="Cheapest"
                size="small"
                color="success"
                icon={<LocalShippingOutlinedIcon sx={{ fontSize: '13px !important' }} aria-hidden />}
                sx={{ fontSize: 11, height: 22, fontWeight: 600 }}
              />
            )}
            {quote.fastest && (
              <Chip
                label="Fastest"
                size="small"
                color="warning"
                icon={<AccessTimeOutlinedIcon sx={{ fontSize: '13px !important' }} aria-hidden />}
                sx={{ fontSize: 11, height: 22, fontWeight: 600 }}
              />
            )}
          </Box>
        </Box>
        <Typography variant="subtitle2" sx={{ mb: 0.25, fontSize: 13 }}>{quote.name}</Typography>
        <Typography variant="caption" color="text.secondary">{quote.service}</Typography>
        <Divider sx={{ my: 1.5 }} />
        <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 600, mb: 0.5 }}>
          EGP {quote.totalPrice.toFixed(2)}
        </Typography>
        <Box display="flex" gap={1} flexWrap="wrap">
          <Typography variant="caption" color="text.secondary">Base: EGP {quote.basePrice.toFixed(2)}</Typography>
          <Typography variant="caption" color="text.secondary">+ Tax: EGP {quote.tax.toFixed(2)}</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={0.5} mt={1.5} pt={1.5} sx={{ borderTop: '0.5px solid rgba(0,0,0,0.08)' }}>
          <AccessTimeOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} aria-hidden />
          <Typography variant="caption" color="text.secondary">Est. delivery:&nbsp;</Typography>
          <Typography variant="caption" fontWeight={600}>{quote.estimatedDays} business days</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
