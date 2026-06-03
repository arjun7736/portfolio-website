import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A developer's portfolio built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.variable} antialiased selection:bg-purple selection:text-white`}>
        <InteractiveBackground />
        {children}
      </body>
    </html>
  );
}
