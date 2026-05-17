import { Grid, TextField, Select, MenuItem, InputLabel, FormControl, FormHelperText, Typography } from '@mui/material';
import { Controller, UseFormReturn } from 'react-hook-form';
import { ShipmentFormData } from '../../types';
import { COUNTRY_OPTIONS } from '../../constants/countries';

interface Props { form: UseFormReturn<ShipmentFormData> }

export default function StepDestination({ form }: Readonly<Props>) {
  const { control, formState: { errors } } = form;

  return (
    <>
      <Typography variant="subtitle1" fontWeight={600} mb={0.5}>Destination details</Typography>
      <Typography variant="caption" color="text.secondary" mb={2} display="block">
        Where should the shipment be delivered?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Controller
            name="destCountry"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.destCountry} size="small">
                <InputLabel id="dest-country-label">Country *</InputLabel>
                <Select {...field} labelId="dest-country-label" label="Country *">
                  {COUNTRY_OPTIONS.map((c) => (
                    <MenuItem key={c.code} value={c.code}>{c.label}</MenuItem>
                  ))}
                </Select>
                {errors.destCountry && (
                  <FormHelperText>{errors.destCountry.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="destCity"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="City *"
                placeholder="e.g. Riyadh"
                error={!!errors.destCity}
                helperText={errors.destCity?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="destPostal"
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth label="Postal code" placeholder="e.g. 12271" />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="destName"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Recipient name *"
                placeholder="Full name"
                error={!!errors.destName}
                helperText={errors.destName?.message}
              />
            )}
          />
        </Grid>
      </Grid>
    </>
  );
}
