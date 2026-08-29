import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const satoshi = localFont({
  src: [
    {
      path: "./font/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./font/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./font/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./font/Satoshi-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "./font/Satoshi-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./font/Satoshi-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MXM Design Studio | Architecture for Intentional Living",
  description:
    "Luxury residential architecture, interior design, and renovation services for clients seeking refined, intentional spaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#d8d0c7] text-zinc-900">{children}</body>
    </html>
  );
}
