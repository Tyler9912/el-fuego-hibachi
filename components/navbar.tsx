'use client';

// Navbar — sticky, transparent over the hero, becomes solid on scroll.
// Collapses to a hamburger menu on mobile.

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

const NAV_LINKS = [
  { href: '/',        label: 'Home'      },
  { href: '/menu',    label: 'Menu'      },
  { href: '/about',   label: 'Our Story' },
  { href: '/gallery', label: 'Gallery'   },
  { href: '/contact', label: 'Contact'   },
];

const YELP_URL = 'https://www.bing.com/search?pglt=393&PC=U523&q=dethaikitcchen2&FORM=ANNTA1';

export default function Navbar() {
  const [isScrolled, setIsScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const pathname = usePathname();

  // Turn solid once user scrolls past the top section
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const isHome = pathname === '/';
  // On the home page the bar starts transparent (over hero photo),
  // then solidifies as the user scrolls. Elsewhere it's always solid.
  const solidBg = !isHome || isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidBg
          ? 'bg-[#1C0F07]/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <UtensilsCrossed className="h-6 w-6 text-[#C9963C] group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-serif text-xl font-bold text-white tracking-wide">
              DE Thai Kitchen 2
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  pathname === href
                    ? 'text-[#C9963C]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={YELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/80 hover:text-white border border-white/30 hover:border-white/60 px-4 py-2 rounded-full transition-all duration-200"
            >
              Yelp Reviews
            </a>
            <Link
              href="/contact"
              className="text-sm font-semibold bg-[#8B1A1A] hover:bg-[#A52020] text-white px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#1C0F07]/98 backdrop-blur-sm ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pt-2 pb-8 space-y-1">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block py-3 text-base font-medium border-b border-white/10 transition-colors duration-200 ${
                pathname === href ? 'text-[#C9963C]' : 'text-white/80 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href={YELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-medium text-white border border-white/30 px-4 py-2.5 rounded-full"
            >
              Yelp Reviews
            </a>
            <Link
              href="/contact"
              className="text-center text-sm font-semibold bg-[#8B1A1A] text-white px-4 py-2.5 rounded-full"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
