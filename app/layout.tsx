
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quantum Learn-a-thon | Registration",
  description: "Register your team for the Quantum Learn-a-thon by Intrino.",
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
