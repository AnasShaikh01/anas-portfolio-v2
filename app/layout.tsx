import type { Metadata } from "next";
import { Syne, Poppins } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anas Shaikh | AI Engineer & Full Stack Developer",
  description:
    "AI Engineer and Full Stack Developer building intelligent products and modern web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${syne.variable} ${poppins.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}