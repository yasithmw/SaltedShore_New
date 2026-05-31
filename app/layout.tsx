import type { Metadata } from "next";
import { DM_Serif_Display, Caveat, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const serif = DM_Serif_Display({
  variable: "--ff-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const hand = Caveat({
  variable: "--ff-hand",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const sans = Hanken_Grotesk({
  variable: "--ff-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Salted Shore — Gelato by the Sea, Made Fresh",
  description:
    "Small-batch gelato churned every morning on Weligama Bay. Real island fruit, big friendly flavours, zero fuss. Open daily 10am–10pm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${hand.variable} ${sans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
