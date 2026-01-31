"use client";

import { TextField, Button, Typography } from "@mui/material";
import PageContainer from "@/components/ui/PageContainer";
import api from "@/lib/apiClient";

export default function Login() {
  const submit = async (e: any) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <PageContainer>
      <Typography variant="h5">Login</Typography>
      <form onSubmit={submit}>
        <TextField name="email" fullWidth label="Email" sx={{ mt: 2 }} />
        <TextField name="password" fullWidth type="password" label="Password" sx={{ mt: 2 }} />
        <Button type="submit" variant="contained" sx={{ mt: 3 }}>Login</Button>
      </form>
    </PageContainer>
  );
}
