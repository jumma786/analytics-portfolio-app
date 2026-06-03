import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jumma Mohammad Teli | Data Analyst Portfolio",
  description: "A data analyst portfolio featuring dashboards, business insights, SQL, Python, Excel, and BI projects.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
