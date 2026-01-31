"use client";
import { Box, Typography } from "@mui/material";

export default function LockedOverlay() {
  return (
    <Box sx={{
      position: "absolute",
      inset: 0,
      bgcolor: "rgba(255,255,255,0.85)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <Typography fontWeight={600}>Verification Required</Typography>
    </Box>
  );
}
