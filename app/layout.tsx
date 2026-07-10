import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "OfficeJok — Sarung Jok Custom Premium",
  description:
    "Sarung jok custom premium untuk kendaraan Anda. Material pilihan, jahitan presisi, garansi 5 tahun.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <SiteNav />
        <main style={{ flex: 1, paddingTop: 64 }}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
