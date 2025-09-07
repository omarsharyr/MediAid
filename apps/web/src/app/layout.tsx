import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: '%s | MediAid',
    default: 'MediAid - AI-Powered Telehealth Platform',
  },
  description: 'Fast, affordable, multilingual healthcare access with AI triage, verified medicine, and teleconsultations for Bangladesh and diaspora.',
  keywords: ['telehealth', 'telemedicine', 'AI', 'healthcare', 'Bangladesh', 'medicine', 'consultation'],
  authors: [{ name: 'MediAid Team' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
