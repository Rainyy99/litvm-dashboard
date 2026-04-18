import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LitVM Dashboard",
  description: "Real-time Litecoin & LitVM Explorer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
