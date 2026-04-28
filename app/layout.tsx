import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kolob Prime Digital — Websites & digital systems for modern businesses',
  description:
    'A Portugal-based digital agency building fast websites, booking systems, dashboards and custom apps that help businesses move faster online.',
  keywords: [
    'digital agency Portugal',
    'web development',
    'custom apps',
    'booking systems',
    'dashboards',
    'automation',
  ],
  metadataBase: new URL('https://kolobprime.digital'),
  openGraph: {
    title: 'Kolob Prime Digital',
    description:
      'Websites, digital systems, custom apps and automation for modern businesses.',
    type: 'website',
    locale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#070A12',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
