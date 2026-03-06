import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Digital Citizen - All the News That's Fit to Click",
  description: "Your trusted source for technology, business, science, and world news.",
  keywords: ["news", "technology", "business", "science", "world"],
  authors: [{ name: "Digital Citizen Media" }],
  openGraph: {
    title: "Digital Citizen",
    description: "All the News That's Fit to Click",
    type: "website",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
        style={{ textRendering: "optimizeLegibility" }}
      >
        {children}
      </body>
    </html>
  );
}
