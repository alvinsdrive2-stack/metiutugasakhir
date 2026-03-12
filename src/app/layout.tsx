import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Spirometri TB Detection System",
  description:
    "Sistem Deteksi Tuberkulosis Berbasis Analisis Fungsi Paru - Hasil Pemeriksaan Spirometri",
  keywords: [
    "spirometri",
    "tuberkulosis",
    "TB",
    "fungsi paru",
    "kesehatan",
    "medical",
  ],
  authors: [{ name: "Medical System" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
