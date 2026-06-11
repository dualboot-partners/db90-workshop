import "../styles/globals.css";

import { Providers } from "@/context/providers";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { Toaster } from "sonner";

const font = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Dualboot React Seed",
  description:
    "A modern Next.js starter template with i18n, TypeScript, and best practices"
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/assets/images/favicon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `
          }}
        />
      </head>

      <body
        className={`${font.className} overflow-y-scroll-auto font-base relative min-h-screen w-full overflow-x-hidden scroll-smooth antialiased`}
      >
        <Providers>
          <Toaster
            theme="system"
            position="bottom-right"
            richColors
            duration={2000}
            closeButton
          />
          {children}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
