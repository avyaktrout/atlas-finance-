import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Atlas - See Everything. Plan Smarter.",
  description: "AI-powered personal finance dashboard that securely connects to your bank accounts, categorizes transactions, and delivers predictive insights.",
  keywords: ["personal finance", "AI", "dashboard", "banking", "budgeting"],
  authors: [{ name: "Atlas Finance" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-[#1A1A1A]`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
