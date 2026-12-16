// For adding custom fonts with other frameworks, see:
// https://tailwindcss.com/docs/font-family
import type { Metadata } from "next";
import { Figtree, Unbounded } from "next/font/google";
import "./globals.css";
import {ReactNode} from "react";

const fontBody = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-figtree",
});

const fontDisplay = Unbounded({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  title: "Cuemark – Film & TV Tracker",
  description: "Track, rate and organize the movies and shows you watch.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: ReactNode;
}>) {
  return (
      <html lang="en" className={`dark ${fontBody.variable} ${fontDisplay.variable}`}>
        <body className="antialiased">
          {children}
        </body>
      </html>
  );
}
