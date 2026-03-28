import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Providers } from "@/components/providers";
import { DbGate } from "@/components/db-gate";
import { Shell } from "@/components/shell";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "WildLens — campus wildlife",
  description: "Share and explore wildlife sightings on the map.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <Providers>
          <DbGate>
            <Shell>{children}</Shell>
          </DbGate>
        </Providers>
      </body>
    </html>
  );
}
