"use client";

import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "next-themes";
import React from "react";

interface Props {
  children: React.ReactNode;
}

export function Providers({ children }: Props) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <CartProvider>{children}</CartProvider>
    </ThemeProvider>
  );
}
