import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-poppins" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: "400", variable: "--font-gm" });
// Times New Roman MT Condensed, the face on Adriana's quote posts. Monotype font: confirm the web licence before launch.
const timesCondensed = localFont({ src: "./fonts/TimesNewRomanMTCondensed.woff2", weight: "400", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "The Joy Collective",
  description: "A letter from Adriana Cox, founder of The Joy Collective. We are not meant to do life alone.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${geistMono.variable} ${timesCondensed.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
