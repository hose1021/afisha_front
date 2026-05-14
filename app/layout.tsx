import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "maplibre-gl/dist/maplibre-gl.css";
import "./theme.css";
import "./globals.css";
import React from "react";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Afisha",
  description: "Афиша событий в стиле Luma"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} ${playfair.variable} theme-root dark`}>
        {children}
      </body>
    </html>
  );
}
