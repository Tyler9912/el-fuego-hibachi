import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';

export const metadata: Metadata = {
  title: 'El Fuego Hibachi | Fresh Off the Flame — Las Vegas',
  description:
    'Hibachi cooked to order in Las Vegas. Steak, shrimp, surf & turf — every plate gets the same fire. 105 W Wyoming Ave, Las Vegas, NV 89102.',
  keywords: 'hibachi Las Vegas, El Fuego Hibachi, hibachi restaurant Las Vegas, Japanese grill Las Vegas, steak and shrimp Las Vegas',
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
      <body className="min-h-[100dvh] bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
