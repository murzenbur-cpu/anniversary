import type { Metadata } from "next";
import { Playfair_Display, Nunito, Dancing_Script } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "For Zainab, With Love | Happy Anniversary",
  description:
    "A little romantic world made by Murtaza for Zainab — celebrating her love for dancing and our anniversary on 28 December.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${nunito.variable} ${dancing.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
