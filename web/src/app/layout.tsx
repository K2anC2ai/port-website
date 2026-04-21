import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khanchai Khamnong — QA Engineer",
  description:
    "Portfolio of Khanchai Khamnong — Quality Assurance Engineer who builds testing tools. ISTQB CTFL certified, creator of Chathai testing framework.",
  keywords: [
    "QA Engineer",
    "Software Testing",
    "Quality Assurance",
    "ISTQB",
    "Cypress",
    "Playwright",
    "Chathai",
    "Khanchai Khamnong",
  ],
  authors: [{ name: "Khanchai Khamnong" }],
  openGraph: {
    title: "Khanchai Khamnong — QA Engineer",
    description:
      "QA Engineer who builds testing tools. Creator of Chathai framework.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
