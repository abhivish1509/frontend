"use client";

import { AppBar, Toolbar, Button, Typography, Box } from "@mui/material";
import Link from "next/link";
import { getToken, logout } from "@/lib/auth";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!getToken());
  }, []);

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Typography sx={{ flexGrow: 1, fontWeight: 700 }}>
          StartupBenefits
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <Link href="/deals"><Button color="inherit">Deals</Button></Link>

          {loggedIn ? (
            <>
              <Link href="/dashboard"><Button color="inherit">Dashboard</Button></Link>
              <Button color="inherit" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Link href="/auth/login"><Button color="inherit">Login</Button></Link>
              <Link href="/auth/register"><Button color="inherit">Register</Button></Link>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
