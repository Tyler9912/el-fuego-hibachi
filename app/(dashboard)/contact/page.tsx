// Contact page — hours, address, map embed, Yelp link, reservation form

import { MapPin, Phone, Clock, Mail, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'Contact & Reservations | Thai Garden',
  description: 'Reserve a table at Thai Garden, find our location, hours, and contact info.',
};

// TODO: Replace with your real Yelp business URL
const YELP_URL = 'https://yelp.com';

// TODO: Replace with your real Google Maps embed src
// Maps → Share → Embed a map → copy the src="" attribute value
const GOOGLE_MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.5!2d-118.25!3d34.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sThai+Garden+Restaurant!5e0!3m2!1sen!2sus!4v1';

const hours = [
  { day: 'Monday',    time: '11:00 AM – 10:00 PM' },
  { day: 'Tuesday',   time: '11:00 AM – 10:00 PM' },
  { day: 'Wednesday', time: '11:00 AM – 10:00 PM' },
  { day: 'Thursday',  time: '11:00 AM – 10:00 PM' },
  { day: 'Friday',    time: '11:00 AM – 11:00 PM' },
  { day: 'Saturday',  time: '12:00 PM – 11:00 PM' },
  { day: 'Sunday',    time: '12:00 PM – 10:00 PM' },
];

const timeSlots = [
  '11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM',
  '5:00 PM','5:30 PM','6:00 PM','6:30 PM','7:00 PM','7:30 PM','8:00 PM','8:30 PM','9:00 PM',
];

const YelpIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.111 18.226c-.141.969-2.119 3.483-3.029 3.847-.311.124-.611.094-.85-.09-.154-.12-.314-.365-2.447-3.827l-.633-1.032c-.203-.332-.154-.76.124-1.07.277-.31.683-.417 1.029-.292l1.154.411c3.712 1.316 3.912 1.436 4.037 1.574.248.28.263.621.015 1.479zm-7.27-6.418c-.123-.425.08-.871.488-1.079l.001-.001 1.098-.554c3.564-1.795 3.78-1.847 3.965-1.802.346.086.572.378.624.819.121.987-.983 3.898-1.678 4.522-.238.215-.519.277-.79.172-.168-.066-.376-.231-3.256-2.612l-.839-.695c-.263-.218-.49-.345-.613-.77zm-5.055 8.983c-.097 1.018-1.063 1.552-2.121 1.2C5.445 21.5 3.31 19.151 2.73 17.955c-.157-.319-.143-.635.045-.881.121-.161.327-.296 4.096-1.67l1.124-.41c.363-.133.767-.007 1.021.319.254.326.27.762.04 1.082l-.68.923c-1.146 1.545-1.328 1.858-1.39 2.473zm-5.32-8.574c-1.001-.36-1.305-1.396-.806-2.396.97-1.96 3.43-4.012 4.763-4.313.358-.081.692.011.907.254.14.16.254.41.358 3.87l.036 1.196c.012.389-.219.746-.588.912-.37.166-.788.09-1.07-.193l-.871-.875c-2.813-2.824-3.04-2.974-3.191-3.021zM8.617 3.34C8.974 2.427 9.994 2.101 11 2.52c1.93.8 3.88 3.278 4.074 4.638.056.385-.065.716-.317.906-.164.124-.4.204-3.868-.16l-1.195-.123c-.387-.04-.702-.298-.804-.659-.103-.361.012-.755.299-.993l.916-.753C12.25 3.814 12.467 3.62 12.45 3c0 0-1.66.165-3.833.34z" />
  </svg>
);

const inputClass =
  'w-full rounded-lg border border-[#E8D8C8] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#1C0F07] placeholder-[#9C8070] focus:outline-none focus:ring-2 focus:ring-[#C9963C]/50 focus:border-[#C9963C] transition';

export default function ContactPage() {
  return (
    <div className="bg-[#FFFDF9] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center py-12 lg:py-16">
          <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Come Visit Us
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#1C0F07] font-bold mb-4">
            Contact & Reservations
          </h1>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ── Left column: info ────────────────────────────────── */}
          <div className="space-y-8">

            {/* Contact details card */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D8C8] shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#1C0F07] mb-6">Get in Touch</h2>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FEF3E2] flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-[#8B1A1A]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C0F07] text-sm mb-0.5">Address</p>
                    {/* TODO: Replace with your real address */}
                    <p className="text-[#5C3D28]/70 text-sm">
                      123 Main Street<br />Anytown, CA 90210
                    </p>
                    <a
                      href="https://maps.google.com/?q=123+Main+Street+Anytown+CA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#8B1A1A] text-xs font-medium mt-1.5 hover:underline"
                    >
                      Get Directions <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FEF3E2] flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-[#8B1A1A]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C0F07] text-sm mb-0.5">Phone</p>
                    {/* TODO: Replace with your real phone number */}
                    <a
                      href="tel:+15551234567"
                      className="text-[#5C3D28]/70 text-sm hover:text-[#8B1A1A] transition-colors"
                    >
                      (555) 123-4567
                    </a>
                    <p className="text-[#5C3D28]/45 text-xs mt-0.5">Reservations & takeout orders</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FEF3E2] flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-[#8B1A1A]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C0F07] text-sm mb-0.5">Email</p>
                    {/* TODO: Replace with your real email */}
                    <a
                      href="mailto:hello@thaigarden.com"
                      className="text-[#5C3D28]/70 text-sm hover:text-[#8B1A1A] transition-colors"
                    >
                      hello@thaigarden.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Hours card */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D8C8] shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="h-5 w-5 text-[#C9963C]" />
                <h2 className="font-serif text-2xl font-bold text-[#1C0F07]">Hours</h2>
              </div>
              <ul className="space-y-0">
                {hours.map((row) => (
                  <li
                    key={row.day}
                    className="flex justify-between items-center py-2.5 border-b border-[#F5ECE0] last:border-0"
                  >
                    <span className="text-sm font-medium text-[#1C0F07]">{row.day}</span>
                    <span className="text-sm text-[#5C3D28]/70">{row.time}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5C3D28]/45 mt-4">
                * Holiday hours may vary. Call ahead to confirm.
              </p>
            </div>

            {/* Yelp card */}
            <div className="bg-[#FEF3E2] rounded-2xl p-6 border border-[#E8D8C8] text-center">
              <p className="font-serif text-lg font-bold text-[#1C0F07] mb-2">Find us on Yelp</p>
              <p className="text-[#5C3D28]/70 text-sm mb-4">
                Read reviews, see photos, and connect with us on Yelp.
              </p>
              <a
                href={YELP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#D32323] hover:bg-[#BF1E1E] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors duration-200"
              >
                <YelpIcon />
                Visit Our Yelp Page
              </a>
            </div>
          </div>

          {/* ── Right column: map + form ─────────────────────────── */}
          <div className="space-y-8">

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-[#E8D8C8] h-64 lg:h-72">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Thai Garden location map"
              />
            </div>

            {/* Reservation form */}
            <div className="bg-white rounded-2xl p-7 border border-[#E8D8C8] shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-[#1C0F07] mb-2">
                Request a Reservation
              </h2>
              <p className="text-[#5C3D28]/60 text-sm mb-6">
                Fill out the form and we'll confirm within a few hours.
                For same-day bookings, please call us directly.
              </p>
              {/*
                This form uses a simple mailto: action as a quick solution.
                For production, swap the action for a real form endpoint
                (e.g. Formspree, Resend, or a Next.js API route).
              */}
              <form
                action="mailto:hello@thaigarden.com"
                method="POST"
                encType="text/plain"
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                      First Name *
                    </label>
                    <input type="text" name="firstName" required placeholder="Jane" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                      Last Name *
                    </label>
                    <input type="text" name="lastName" required placeholder="Smith" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                    Phone Number *
                  </label>
                  <input type="tel" name="phone" required placeholder="(555) 000-0000" className={inputClass} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                      Date *
                    </label>
                    <input type="date" name="date" required className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                      Time *
                    </label>
                    <select name="time" required className={inputClass}>
                      <option value="">Select…</option>
                      {timeSlots.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                    Party Size *
                  </label>
                  <select name="partySize" required className={inputClass}>
                    <option value="">Select…</option>
                    {[1,2,3,4,5,6,7,8,'9+'].map((n) => (
                      <option key={String(n)} value={String(n)}>
                        {n} {n === 1 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#1C0F07] mb-1.5">
                    Special Requests
                  </label>
                  <textarea
                    name="requests"
                    rows={3}
                    placeholder="Allergies, special occasions, seating preferences…"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#8B1A1A] hover:bg-[#A52020] text-white font-semibold py-3.5 rounded-full transition-colors duration-200 text-sm"
                >
                  Send Reservation Request
                </button>
                <p className="text-center text-xs text-[#5C3D28]/45">
                  Or call us directly:{' '}
                  <a href="tel:+15551234567" className="text-[#8B1A1A] hover:underline">
                    (555) 123-4567
                  </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
