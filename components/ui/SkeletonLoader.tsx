"use client";
import { Skeleton, Box } from "@mui/material";

export default function SkeletonLoader() {
  return (
    <Box>
      <Skeleton variant="rectangular" height={140} />
      <Skeleton sx={{ mt: 1 }} />
      <Skeleton width="60%" />
    </Box>
  );
}
