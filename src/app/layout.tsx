
import type { Metadata } from 'next';
import { Inter, PT_Sans } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-pt-sans',
});


export const metadata: Metadata = {
  metadataBase: new URL('https://ppf-calculator.example.com'), // Replace with your actual domain
  title: 'Samriddhi Sahayak: PPF Calculator for India | Estimate Maturity & Returns',
  description:
    'An easy-to-use PPF calculator to project your Public Provident Fund investments, interest, and maturity amount with high accuracy. Plan your tax-free investments in India.',
  keywords: [
    'PPF Calculator',
    'PPF Calculator India',
    'Public Provident Fund',
    'PPF Interest Rate',
    'PPF Maturity Amount',
    'PPF Investment',
    'Tax-Free Investment',
    'Online PPF Calculator',
    'Samriddhi Sahayak',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Samriddhi Sahayak: PPF Calculator for India',
    description: 'A comprehensive and easy-to-use PPF calculator to estimate your returns and plan your investments.',
    url: '/',
    siteName: 'Samriddhi Sahayak',
    images: [
      {
        url: '/og-image.png', // Replace with a path to your actual Open Graph image
        width: 1200,
        height: 630,
        alt: 'Samriddhi Sahayak PPF Calculator',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samriddhi Sahayak: PPF Calculator for India',
    description: 'Estimate your PPF maturity amount and returns with our accurate and user-friendly calculator.',
    images: ['/twitter-image.png'], // Replace with a path to your actual Twitter image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ptSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
