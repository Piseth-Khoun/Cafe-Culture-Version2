import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display, Space_Mono } from "next/font/google";
import "./globals.css";

const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", weight: ["400", "500", "600", "700", "800"] });
const pf = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["500", "600", "700", "800"] });
const sm = Space_Mono({ subsets: ["latin"], variable: "--font-space", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "Café Culture — Specialty coffee in Phnom Penh",
  description: "Thoughtfully crafted coffee, fresh pastries and a welcoming place to slow down.",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1eadf",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dm.variable} ${pf.variable} ${sm.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
