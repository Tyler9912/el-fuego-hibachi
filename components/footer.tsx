// Footer — restaurant info, links, hours, and Yelp button

import Link from 'next/link';
import { UtensilsCrossed, MapPin, Phone, Clock } from 'lucide-react';

// TODO: Replace with your real Yelp business page URL
const YELP_URL = 'https://yelp.com';

const YelpIcon = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.111 18.226c-.141.969-2.119 3.483-3.029 3.847-.311.124-.611.094-.85-.09-.154-.12-.314-.365-2.447-3.827l-.633-1.032c-.203-.332-.154-.76.124-1.07.277-.31.683-.417 1.029-.292l1.154.411c3.712 1.316 3.912 1.436 4.037 1.574.248.28.263.621.015 1.479zm-7.27-6.418c-.123-.425.08-.871.488-1.079l.001-.001 1.098-.554c3.564-1.795 3.78-1.847 3.965-1.802.346.086.572.378.624.819.121.987-.983 3.898-1.678 4.522-.238.215-.519.277-.79.172-.168-.066-.376-.231-3.256-2.612l-.839-.695c-.263-.218-.49-.345-.613-.77zm-5.055 8.983c-.097 1.018-1.063 1.552-2.121 1.2C5.445 21.5 3.31 19.151 2.73 17.955c-.157-.319-.143-.635.045-.881.121-.161.327-.296 4.096-1.67l1.124-.41c.363-.133.767-.007 1.021.319.254.326.27.762.04 1.082l-.68.923c-1.146 1.545-1.328 1.858-1.39 2.473zm-5.32-8.574c-1.001-.36-1.305-1.396-.806-2.396.97-1.96 3.43-4.012 4.763-4.313.358-.081.692.011.907.254.14.16.254.41.358 3.87l.036 1.196c.012.389-.219.746-.588.912-.37.166-.788.09-1.07-.193l-.871-.875c-2.813-2.824-3.04-2.974-3.191-3.021zM8.617 3.34C8.974 2.427 9.994 2.101 11 2.52c1.93.8 3.88 3.278 4.074 4.638.056.385-.065.716-.317.906-.164.124-.4.204-3.868-.16l-1.195-.123c-.387-.04-.702-.298-.804-.659-.103-.361.012-.755.299-.993l.916-.753C12.25 3.814 12.467 3.62 12.45 3c0 0-1.66.165-3.833.34z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-[#1C0F07] text-white">
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9963C] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="h-6 w-6 text-[#C9963C]" />
              <span className="font-serif text-xl font-bold">Thai Garden</span>
            </div>
            <p className="text-white/55 text-sm leading-relaxed">
              Bringing the warmth and richness of Thailand to your table since 2005.
              Every dish tells a story of family, tradition, and love.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-[#C9963C] font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { href: '/',        label: 'Home'      },
                { href: '/menu',    label: 'Our Menu'  },
                { href: '/about',   label: 'Our Story' },
                { href: '/gallery', label: 'Gallery'   },
                { href: '/contact', label: 'Contact'   },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/55 hover:text-[#C9963C] text-sm transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-[#C9963C] font-semibold mb-4">Hours</h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 text-[#C9963C] shrink-0" />
                <div>
                  <p className="text-white/80 font-medium">Mon – Fri</p>
                  <p>11:00 AM – 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 text-[#C9963C] shrink-0" />
                <div>
                  <p className="text-white/80 font-medium">Sat – Sun</p>
                  <p>12:00 PM – 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact + Yelp */}
          <div>
            <h4 className="font-serif text-[#C9963C] font-semibold mb-4">Find Us</h4>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-[#C9963C] shrink-0" />
                {/* TODO: Replace with your actual address */}
                <span>123 Main Street<br />Anytown, CA 90210</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#C9963C] shrink-0" />
                {/* TODO: Replace with your actual phone number */}
                <a href="tel:+15551234567" className="hover:text-[#C9963C] transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={YELP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D32323] hover:bg-[#BF1E1E] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors duration-200"
                >
                  <YelpIcon />
                  Read our Yelp Reviews
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/35">
          <p>© {new Date().getFullYear()} Thai Garden Restaurant. All rights reserved.</p>
          <p>Made with care in California</p>
        </div>
      </div>
    </footer>
  );
}
