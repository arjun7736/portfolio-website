import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { InteractiveBackground } from "./components/InteractiveBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Modern Portfolio",
  description: "A minimalist developer portfolio built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased selection:bg-purple selection:text-white`}>
        <InteractiveBackground />
        {children}
      </body>
    </html>
  );
}
