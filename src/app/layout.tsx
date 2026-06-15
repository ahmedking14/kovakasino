import type { Metadata } from "next";
import { Unbounded, Inter } from "next/font/google";
import { WalletProvider } from "@/context/WalletContext";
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
  title: {
    default: "BetMetrix — Free Demo Casino",
    template: "%s | BetMetrix",
  },
  description:
    "Spin 59+ Pragmatic & Hacksaw slots free. Cousin site to BetMetrics.ca — demo credits, weekly draws, viral casino vibes.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-180.png", sizes: "180x180", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${unbounded.variable} ${inter.variable} h-full`}>
      <body className="min-h-full antialiased">
        <WalletProvider>
          <AppShell>{children}</AppShell>
        </WalletProvider>
      </body>
    </html>
  );
}
