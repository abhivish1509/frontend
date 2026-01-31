"use client";

import { Button } from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AnimatedButton({ href }: { href: string }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Link href={href}>
        <Button variant="contained" sx={{ mt: 4 }}>
          Explore Deals
        </Button>
      </Link>
    </motion.div>
  );
}
