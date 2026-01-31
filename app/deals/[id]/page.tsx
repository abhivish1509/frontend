"use client";

import { Typography, Button } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import api from "@/lib/apiClient";
import { useEffect, useState } from "react";

export default function DealDetails({ params }: any) {
  const [deal, setDeal] = useState<any>(null);

  useEffect(() => {
    api.get(`/deals/${params.id}`).then(res => setDeal(res.data));
  }, []);

  const claim = async () => {
    await api.post(`/claims/${params.id}`);
    alert("Deal claimed");
  };

  if (!deal) return null;

  return (
    <PageContainer>
      <Typography variant="h4">{deal.title}</Typography>
      <Typography sx={{ mt: 2 }}>{deal.description}</Typography>
      <Button variant="contained" sx={{ mt: 4 }} onClick={claim}>
        Claim Deal
      </Button>
    </PageContainer>
  );
}
