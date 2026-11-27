import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const stackSansText = localFont({
  src: "./font/StackSansText-Variable.woff2",
  weight: "200 700",
  variable: "--font-stack-sans-text",
  display: "swap",
});

const stackSansHeadline = localFont({
  src: "./font/StackSansHeadline-Variable.woff2",
  weight: "200 700",
  variable: "--font-stack-sans-headline",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MXM Design Studio | Architecture for Intentional Living",
  description: "Explore the architecture, interiors, and urban planning work of MXM Design Studio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${stackSansText.variable} ${stackSansHeadline.variable} antialiased motion-safe:scroll-smooth`}>
      <body className="bg-paper font-sans text-ink selection:bg-accent selection:text-ink">{children}</body>
    </html>
  );
}
