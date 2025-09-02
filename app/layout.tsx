import type { Metadata } from "next";
import "./globals.css";
import { Poppins, Inter } from "next/font/google";

const poppins = Poppins({ weight: ["600","700","800"], subsets: ["latin"], variable: "--font-head" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "OD Socials — Your Brand. Our Creativity.",
  description: "OD Socials LTD — Full-service social media & content studio.",
  keywords: ["OD Socials", "social media", "content", "agency", "Southampton"]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-alabaster selection:bg-azure/20 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
