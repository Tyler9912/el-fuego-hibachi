import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';

export const metadata: Metadata = {
  title: 'DE Thai Kitchen 2 | Authentic Thai Cuisine — Las Vegas',
  description:
    'Authentic Thai food in Las Vegas. Fresh ingredients, bold flavors, and warm hospitality at DE Thai Kitchen 2 on Las Vegas Blvd S.',
  keywords: 'Thai restaurant Las Vegas, DE Thai Kitchen 2, Thai food Las Vegas, authentic Thai cuisine',
};

export const viewport: Viewport = {
  maximumScale: 1,
};

// Body font — clean modern sans-serif
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

// Heading font — elegant serif for the restaurant feel
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="min-h-[100dvh] bg-[#FFFDF9] text-[#1C0F07] antialiased">
        {children}
      </body>
    </html>
  );
}
