import type { Metadata } from "next";
import { Unbounded, Inter } from "next/font/google";
import { WalletProvider } from "@/context/WalletContext";
import { AppProvider } from "@/context/AppContext";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: { default: "BetMetrix — Demo Casino & Sports Hub", template: "%s | BetMetrix" },
  description: "Premium demo casino with 59+ slots, cinematic classical design, sports picks, and full interactive pages. Demo-only — no real money.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "BetMetrix Demo Casino",
    description: "Classical casino elegance with Pragmatic & Hacksaw demo slots.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <AppProvider>
          <WalletProvider>
            <AppShell>{children}</AppShell>
          </WalletProvider>
        </AppProvider>
      </body>
    </html>
  );
}
