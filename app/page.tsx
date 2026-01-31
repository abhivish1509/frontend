"use client";

import { Typography, Button } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import Link from "next/link";

export default function Home() {
  return (
    <PageContainer>
      <Typography variant="h2" fontWeight={700}>
        Exclusive SaaS Deals for Startups
      </Typography>
      <Typography sx={{ mt: 2 }}>
        Save money. Build faster. Grow smarter.
      </Typography>

      <Link href="/deals">
        <Button variant="contained" sx={{ mt: 4 }}>
          Explore Deals
        </Button>
      </Link>
    </PageContainer>
  );
}
