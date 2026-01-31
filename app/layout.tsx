"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/theme/muiTheme";
import Navbar from "@/components/layout/Navbar";
import PageTransition from "@/components/ui/PageTransition";

export default function RootLayout({ children }: any) {
  return (
    <html>
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Navbar />
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
