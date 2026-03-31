'use client';

// Navbar — sticky, transparent over the hero, becomes solid on scroll.
// Single-page site — all links are anchor scrolls or external.

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Flame } from 'lucide-react';

const NAV_LINKS = [
  { href: '#dishes',  label: 'Menu'     },
  { href: '#reviews', label: 'Reviews'  },
  { href: '#gallery', label: 'Photos'   },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const solidBg = isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidBg ? 'bg-[#0a0a0a]/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Flame className="h-6 w-6 text-[#e8420a] group-hover:scale-110 transition-transform duration-300" />
            <span className="font-serif text-xl font-bold text-white tracking-wide">
              El Fuego Hibachi
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium tracking-wide text-white/80 hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://maps.google.com/maps?q=105+W+Wyoming+Ave,+Las+Vegas,+NV+89102"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-white/80 hover:text-white border border-white/30 hover:border-white/60 px-4 py-2 rounded-full transition-all duration-200"
            >
              Directions
            </a>
            <a
              href="tel:+17025825132"
              className="text-sm font-semibold bg-[#e8420a] hover:bg-[#cc3a09] text-white px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              (702) 582-5132
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0a0a0a]/98 backdrop-blur-sm ${
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pt-2 pb-8 space-y-1">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-base font-medium border-b border-white/10 text-white/80 hover:text-white transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="https://maps.google.com/maps?q=105+W+Wyoming+Ave,+Las+Vegas,+NV+89102"
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-sm font-medium text-white border border-white/30 px-4 py-2.5 rounded-full"
            >
              Get Directions
            </a>
            <a
              href="tel:+17025825132"
              className="text-center text-sm font-semibold bg-[#e8420a] text-white px-4 py-2.5 rounded-full"
            >
              Call (702) 582-5132
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
