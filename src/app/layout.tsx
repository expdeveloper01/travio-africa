import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from '@/components/layout/Navbar';
import { Providers } from './providers';
import { cn } from '@/lib/utils';
import './globals.css';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'TravioAfrica - Discover African Adventures',
  description: 'Book unforgettable African safari tours and cultural experiences with TravioAfrica.',
  keywords: ['African tours', 'safari', 'travel', 'Ghana', 'Cape Coast', 'adventure'],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={cn('min-h-screen bg-white antialiased')} suppressHydrationWarning>
        <Providers>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}