import { Card, CardContent, Skeleton, Box } from '@mui/material';
export default function CourierCardSkeleton() {
  return (
    <Card>
      <CardContent sx={{ p: 2 }}>
        <Box display="flex" justifyContent="space-between" mb={1.5}>
          <Skeleton variant="rounded" width={40} height={40} />
          <Skeleton variant="rounded" width={70} height={22} />
        </Box>
        <Skeleton width="55%" height={16} sx={{ mb: 0.5 }} />
        <Skeleton width="40%" height={13} sx={{ mb: 1.5 }} />
        <Skeleton width="50%" height={28} sx={{ mb: 0.5 }} />
        <Skeleton width="70%" height={13} sx={{ mb: 1.5 }} />
        <Skeleton width="60%" height={13} />
      </CardContent>
    </Card>
  );
}
