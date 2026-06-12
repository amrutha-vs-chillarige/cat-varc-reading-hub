import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAT VARC Reading Hub",
  description: "Daily curated reading for CAT VARC preparation",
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
