import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jonathan Baker | Software Engineer & Co-Founder",
  description:
    "Portfolio of Jonathan Baker: Computer Science student at University of Evansville and COO/Co-Founder of PoliTech LLC.",
  keywords: ["Jonathan Baker", "Software Engineer", "University of Evansville", "PoliTech LLC", "Azure", "React", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}