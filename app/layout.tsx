import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';

export const metadata: Metadata = {
  title: 'Thai Garden | Authentic Thai Cuisine',
  description:
    'Experience the rich flavors and vibrant culture of Thailand. Fresh ingredients, family recipes, and warm hospitality in every dish.',
  keywords: 'Thai restaurant, Thai food, authentic Thai cuisine, Thai Garden',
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
