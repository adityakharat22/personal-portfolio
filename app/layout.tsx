import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import PortfolioShell from "@/components/layout/PortfolioShell";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const accent = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
  variable: "--font-accent",
});

export const metadata: Metadata = {
  title: "Adityaa",
  description:
    "Portfolio of Aditya Kharat, a fullstack software and AI engineer. AI executes; judgment leads.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${GeistMono.variable} ${accent.variable}`}
      >
        <ThemeProvider>
          <PortfolioShell>{children}</PortfolioShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
