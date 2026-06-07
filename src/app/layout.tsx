import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "1CG | Commercial Glass, Glazing & Facade Systems",
  description:
    "Commercial glazing, curtain wall, storefront, window wall, interior glass, and facade systems across the Southeast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}
