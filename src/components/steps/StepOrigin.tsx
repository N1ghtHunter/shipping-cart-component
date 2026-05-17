import { Grid, TextField, Select, MenuItem, InputLabel, FormControl, FormHelperText, Typography } from '@mui/material';
import { Controller, UseFormReturn } from 'react-hook-form';
import { ShipmentFormData } from '../../types';
import { COUNTRY_OPTIONS } from '../../constants/countries';

interface Props { form: UseFormReturn<ShipmentFormData> }

export default function StepOrigin({ form }: Readonly<Props>) {
  const { control, formState: { errors } } = form;

  return (
    <>
      <Typography variant="subtitle1" fontWeight={600} mb={0.5}>Origin details</Typography>
      <Typography variant="caption" color="text.secondary" mb={2} display="block">
        Where is the shipment coming from?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Controller
            name="originCountry"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.originCountry} size="small">
                <InputLabel id="origin-country-label">Country *</InputLabel>
                <Select {...field} labelId="origin-country-label" label="Country *">
                  {COUNTRY_OPTIONS.map((c) => (
                    <MenuItem key={c.code} value={c.code}>{c.label}</MenuItem>
                  ))}
                </Select>
                {errors.originCountry && (
                  <FormHelperText>{errors.originCountry.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="originCity"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="City *"
                placeholder="e.g. Cairo"
                error={!!errors.originCity}
                helperText={errors.originCity?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="originPostal"
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth label="Postal code" placeholder="e.g. 11511" />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="originStreet"
            control={control}
            render={({ field }) => (
              <TextField {...field} fullWidth label="Street address" placeholder="Building, street name" />
            )}
          />
        </Grid>
      </Grid>
    </>
  );
}
