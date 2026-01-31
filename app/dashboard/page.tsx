"use client";

import { Typography, Card, CardContent } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import api from "@/lib/apiClient";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    api.get("/claims/my").then(res => setClaims(res.data));
  }, []);

  return (
    <PageContainer>
      <Typography variant="h4">My Claimed Deals</Typography>

      {claims.map((c: any) => (
        <Card key={c._id} sx={{ mt: 3 }}>
          <CardContent>
            <Typography>{c.deal.title}</Typography>
            <Typography color="warning.main">{c.status}</Typography>
          </CardContent>
        </Card>
      ))}
    </PageContainer>
  );
}
