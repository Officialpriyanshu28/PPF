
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
  title: 'Samriddhi Sahayak: PPF Calculator',
  description:
    'An easy-to-use PPF calculator to project your Public Provident Fund investments, interest, and maturity amount with high accuracy.',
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

    