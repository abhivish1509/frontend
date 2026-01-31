"use client";

import { Box } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import DealCard from "@/components/deals/DealCard";
import api from "@/lib/apiClient";
import { useEffect, useState } from "react";

export default function Deals() {
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    api.get("/deals").then(res => setDeals(res.data));
  }, []);

  return (
    <PageContainer>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3 }}>
        {deals.map((d: any) => <DealCard key={d._id} deal={d} />)}
      </Box>
    </PageContainer>
  );
}
