import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BillsZM — Pay All Your Bills in One Place",
  description: "Pay ZESCO, LCC, water, DStv, Airtel, MTN and more — all in one app. Zambia's easiest bill payment platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
