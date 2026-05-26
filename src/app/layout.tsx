import type { Metadata } from "next";
import { Outfit, Caveat } from "next/font/google";
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hoang Binh Quan | Back-end Engineer Portfolio",
  description: "Explore the backend architecture, API designs, and AI automation workflows of Hoang Binh Quan, a premium Back-end Developer.",
  keywords: ["Hoang Binh Quan", "Back-end Engineer", "PHP Developer", "Laravel", "MySQL", "API Design", "n8n", "OpenAI"],
  authors: [{ name: "Hoang Binh Quan" }],
  openGraph: {
    title: "Hoang Binh Quan | Back-end Engineer Portfolio",
    description: "High-end software engineering, including RESTful & GraphQL APIs, Database Engineering, and AI-driven automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${caveat.variable}`}>
      <head>
        <style>{`
          :root {
            --font-primary: var(--font-outfit);
            --font-signature: var(--font-caveat);
          }
        `}</style>
      </head>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
