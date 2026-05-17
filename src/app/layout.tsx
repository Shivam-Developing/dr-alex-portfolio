import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Alex Carter | Senior Radiation Oncologist | San Francisco",
  description: "Advanced Radiation Therapy, Precision Oncology & Personalized Cancer Treatment by Dr. Alex Carter with 18+ Years of Clinical Experience in San Francisco, CA.",
  keywords: "radiation oncologist, cancer treatment, IMRT, IGRT, SBRT, precision oncology, San Francisco, CA, Dr. Alex Carter",
  authors: [{ name: "Dr. Alex Carter" }],
  openGraph: {
    title: "Dr. Alex Carter | Senior Radiation Oncologist",
    description: "Advanced Radiation Therapy, Precision Oncology & Personalized Cancer Treatment in San Francisco",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}