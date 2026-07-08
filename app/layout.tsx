import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Kroger Promo Pulse",
  description: "Demo dashboard for pricing and promotions listening themes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
