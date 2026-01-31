"use client";
import { Box } from "@mui/material";

export default function PageContainer({ children }: any) {
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, py: 4 }}>
      {children}
    </Box>
  );
}
