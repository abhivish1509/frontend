"use client";

import { Card, CardContent, Typography } from "@mui/material";
import Link from "next/link";
import LockedOverlay from "./LockedOverlay";

export default function DealCard({ deal }: any) {
  return (
    <Link href={`/deals/${deal._id}`}>
      <Card sx={{ position: "relative", cursor: "pointer" }}>
        {deal.isLocked && <LockedOverlay />}
        <CardContent>
          <Typography variant="h6">{deal.title}</Typography>
          <Typography>{deal.partner}</Typography>
        </CardContent>
      </Card>
    </Link>
  );
}
