import { Card, CardContent, Typography, Box, Divider, Chip } from '@mui/material';
import {
  PlaceOutlinedIcon,
  FlagOutlinedIcon,
  ScaleOutlinedIcon,
  Inventory2OutlinedIcon,
  PublicOutlinedIcon,
} from '../icons';
import { Control, useWatch } from 'react-hook-form';
import { ShipmentFormData } from '../types';
import { COUNTRY_NAMES } from '../constants/countries';

interface Props { control: Control<ShipmentFormData> }

function Row({ icon, label, value }: Readonly<{ icon: React.ReactNode; label: string; value: React.ReactNode }>) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={1.25}>
      <Box display="flex" alignItems="center" gap={0.75}>
        {icon}
        <Typography variant="caption" color="text.secondary">{label}</Typography>
      </Box>
      <Box textAlign="right" maxWidth="55%">{value}</Box>
    </Box>
  );
}

export default function SidebarSummary({ control }: Readonly<Props>) {
  const [originCountry, originCity, destCountry, destCity, weight, length, width, height] = useWatch({
    control,
    name: ['originCountry', 'originCity', 'destCountry', 'destCity', 'weight', 'length', 'width', 'height'],
  });

  const isInternational = Boolean(originCountry && destCountry && originCountry !== destCountry);
  const fromLabel = [originCity, COUNTRY_NAMES[originCountry ?? '']].filter(Boolean).join(', ') || '—';
  const toLabel = [destCity, COUNTRY_NAMES[destCountry ?? '']].filter(Boolean).join(', ') || '—';
  const hasDims = Boolean(length && width && height);
  const volWeight = hasDims
    ? ((Number(length) * Number(width) * Number(height)) / 5000).toFixed(2) + ' kg'
    : null;
  const iconSx = { fontSize: 15, color: 'primary.main' };
  const neutralIconSx = { fontSize: 15, color: 'text.disabled' };

  return (
    <Card sx={{ position: { md: 'sticky' }, top: { md: 24 } }}>
      <CardContent sx={{ p: 2 }}>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', mb: 1.5, display: 'block' }}
        >
          Shipment summary
        </Typography>
        <Row
          icon={<PlaceOutlinedIcon sx={iconSx} aria-hidden />}
          label="From"
          value={<Typography variant="caption" fontWeight={500}>{fromLabel}</Typography>}
        />
        <Row
          icon={<FlagOutlinedIcon sx={iconSx} aria-hidden />}
          label="To"
          value={<Typography variant="caption" fontWeight={500}>{toLabel}</Typography>}
        />
        <Divider sx={{ my: 1.25 }} />
        <Row
          icon={<ScaleOutlinedIcon sx={neutralIconSx} aria-hidden />}
          label="Weight"
          value={
            <Typography variant="caption" fontWeight={500}>
              {weight && weight > 0 ? `${Number(weight).toFixed(2)} kg` : '—'}
            </Typography>
          }
        />
        <Row
          icon={<Inventory2OutlinedIcon sx={neutralIconSx} aria-hidden />}
          label="Dimensions"
          value={
            <Typography variant="caption" fontWeight={500}>
              {hasDims ? `${length} × ${width} × ${height} cm` : '—'}
            </Typography>
          }
        />
        {volWeight && (
          <Row
            icon={<Inventory2OutlinedIcon sx={neutralIconSx} aria-hidden />}
            label="Vol. weight"
            value={<Typography variant="caption" fontWeight={500}>{volWeight}</Typography>}
          />
        )}
        <Divider sx={{ my: 1.25 }} />
        <Row
          icon={<PublicOutlinedIcon sx={neutralIconSx} aria-hidden />}
          label="Type"
          value={
            isInternational ? (
              <Chip label="International" size="small" color="primary" variant="outlined" sx={{ fontSize: 10, height: 20 }} />
            ) : (
              <Chip label="Domestic" size="small" variant="outlined" sx={{ fontSize: 10, height: 20 }} />
            )
          }
        />
      </CardContent>
    </Card>
  );
}
