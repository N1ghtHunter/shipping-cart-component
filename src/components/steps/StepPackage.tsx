import { useEffect } from 'react';
import { Grid, TextField, InputAdornment, Typography, Box, Alert } from '@mui/material';
import { Controller, UseFormReturn, useWatch } from 'react-hook-form';
import { ShipmentFormData } from '../../types';
import { bindNumberField } from '../../utils/formHelpers';

interface Props { form: UseFormReturn<ShipmentFormData> }

/** Narrow xs={4} columns — shrink label, input, and adornment to avoid overlap. */
const dimensionFieldSx = {
  '& .MuiInputLabel-root': {
    fontSize: { xs: '0.7rem', sm: '0.875rem' },
  },
  '& .MuiInputLabel-root.MuiInputLabel-shrink': {
    fontSize: { xs: '0.65rem', sm: '0.75rem' },
  },
  '& .MuiOutlinedInput-input': {
    fontSize: { xs: '0.8125rem', sm: '0.875rem' },
    px: { xs: 0.75, sm: 1.25 },
  },
  '& .MuiInputAdornment-root': {
    fontSize: { xs: '0.65rem', sm: '0.75rem' },
    '& p': { fontSize: 'inherit' },
  },
} as const;

export default function StepPackage({ form }: Readonly<Props>) {
  const { control, formState: { errors }, clearErrors } = form;
  const [l, w, h] = useWatch({ control, name: ['length', 'width', 'height'] });
  const hasDims = Number(l) > 0 && Number(w) > 0 && Number(h) > 0;

  useEffect(() => {
    if (hasDims) {
      clearErrors(['length', 'width', 'height']);
    }
  }, [hasDims, clearErrors]);
  const volWeight = hasDims
    ? ((Number(l) * Number(w) * Number(h)) / 5000).toFixed(2)
    : null;

  return (
    <>
      <Typography variant="subtitle1" fontWeight={600} mb={0.5}>Package dimensions</Typography>
      <Typography variant="caption" color="text.secondary" mb={2} display="block">
        Enter weight and size for an accurate quote.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Controller
            name="weight"
            control={control}
            render={({ field }) => (
              <TextField
                {...bindNumberField(field.value, field.onChange)}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                fullWidth
                label="Weight *"
                type="number"
                inputProps={{ min: 0.01, step: 0.1 }}
                InputProps={{ endAdornment: <InputAdornment position="end">kg</InputAdornment> }}
                error={!!errors.weight}
                helperText={errors.weight?.message ?? 'Must be greater than zero'}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller
            name="declaredValue"
            control={control}
            render={({ field }) => (
              <TextField
                {...bindNumberField(field.value, field.onChange)}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                fullWidth
                label="Declared value"
                type="number"
                inputProps={{ min: 0 }}
                InputProps={{ startAdornment: <InputAdornment position="start">EGP</InputAdornment> }}
                error={!!errors.declaredValue}
                helperText={errors.declaredValue?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={4}>
          <Controller
            name="length"
            control={control}
            render={({ field }) => (
              <TextField
                {...bindNumberField(field.value, field.onChange)}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                fullWidth
                label="Length"
                type="number"
                sx={dimensionFieldSx}
                inputProps={{ min: 0, step: 0.1 }}
                InputProps={{ endAdornment: <InputAdornment position="end">cm</InputAdornment> }}
                error={!!errors.length}
                helperText={errors.length?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={4}>
          <Controller
            name="width"
            control={control}
            render={({ field }) => (
              <TextField
                {...bindNumberField(field.value, field.onChange)}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                fullWidth
                label="Width"
                type="number"
                sx={dimensionFieldSx}
                inputProps={{ min: 0, step: 0.1 }}
                InputProps={{ endAdornment: <InputAdornment position="end">cm</InputAdornment> }}
                error={!!errors.width}
                helperText={errors.width?.message}
              />
            )}
          />
        </Grid>
        <Grid item xs={4}>
          <Controller
            name="height"
            control={control}
            render={({ field }) => (
              <TextField
                {...bindNumberField(field.value, field.onChange)}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
                fullWidth
                label="Height"
                type="number"
                sx={dimensionFieldSx}
                inputProps={{ min: 0, step: 0.1 }}
                InputProps={{ endAdornment: <InputAdornment position="end">cm</InputAdornment> }}
                error={!!errors.height}
                helperText={errors.height?.message}
              />
            )}
          />
        </Grid>
        {volWeight && (
          <Grid item xs={12}>
            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primary.light', border: '0.5px solid', borderColor: 'primary.main' }}>
              <Typography variant="caption" color="primary.main">
                Volumetric weight (L×W×H ÷ 5000): <strong>{volWeight} kg</strong> — couriers charge whichever is higher.
              </Typography>
            </Box>
          </Grid>
        )}
        <Grid item xs={12}>
          <Alert severity="info" sx={{ fontSize: 12 }}>
            For international shipments, the higher of actual and volumetric weight applies.
          </Alert>
        </Grid>
      </Grid>
    </>
  );
}
