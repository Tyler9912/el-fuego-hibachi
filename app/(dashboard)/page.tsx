// Home page — hero, info bar, featured dishes, story teaser, reviews, gallery preview, CTA

import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Clock, Phone, ArrowRight, ChevronRight } from 'lucide-react';

// TODO: Replace with your real Yelp business page URL
const YELP_URL = 'https://yelp.com';

// ── Reviews ── Replace with your real reviews from Yelp / Google ──────────
const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    rating: 5,
    date: 'March 2025',
    text: "Absolutely the best Thai food I've had outside of Bangkok. The Tom Kha Gai is creamy and perfectly balanced, and the Pad Thai is the real deal — not the Americanized version. The staff makes you feel like family.",
    source: 'Yelp',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    date: 'February 2025',
    text: "We've been coming here for 10 years and the quality never drops. The massaman curry is rich and slow-cooked — you can taste the love in every bite. Highly recommend the pineapple fried rice too.",
    source: 'Google',
  },
  {
    id: 3,
    name: 'Lisa K.',
    rating: 5,
    date: 'January 2025',
    text: "Hidden gem! The whole fish is a showstopper — crispy outside, flaky inside, and that sauce is incredible. The atmosphere is warm and cozy, perfect for date night or family dinners.",
    source: 'Yelp',
  },
];

// ── Featured dishes ── Replace image URLs with your own photos ────────────
// Place your photos in /public/images/ and use "/images/your-photo.jpg"
const featuredDishes = [
  {
    name: 'Tom Kha Gai',
    description: 'Creamy coconut milk soup with chicken, galangal & lemongrass',
    price: '$12.95',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
  },
  {
    name: 'Pad Thai',
    description: 'Wok-tossed rice noodles with egg, peanuts & tamarind sauce',
    price: '$15.95',
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80',
  },
  {
    name: 'Massaman Curry',
    description: 'Slow-cooked beef, potatoes & peanuts in aromatic curry',
    price: '$18.95',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80',
  },
];

// Gallery preview photos — replace with your own
const galleryPreviews = [
  { src: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=600&q=80', alt: 'Thai curry', tall: true },
  { src: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80', alt: 'Pad Thai', tall: false },
  { src: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=600&q=80', alt: 'Restaurant ambiance', tall: false },
  { src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80', alt: 'Thai spices', tall: false },
  { src: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80', alt: 'Thai dish', tall: true },
  { src: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80', alt: 'Tom Yum soup', tall: false },
];

const YelpIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.111 18.226c-.141.969-2.119 3.483-3.029 3.847-.311.124-.611.094-.85-.09-.154-.12-.314-.365-2.447-3.827l-.633-1.032c-.203-.332-.154-.76.124-1.07.277-.31.683-.417 1.029-.292l1.154.411c3.712 1.316 3.912 1.436 4.037 1.574.248.28.263.621.015 1.479zm-7.27-6.418c-.123-.425.08-.871.488-1.079l.001-.001 1.098-.554c3.564-1.795 3.78-1.847 3.965-1.802.346.086.572.378.624.819.121.987-.983 3.898-1.678 4.522-.238.215-.519.277-.79.172-.168-.066-.376-.231-3.256-2.612l-.839-.695c-.263-.218-.49-.345-.613-.77zm-5.055 8.983c-.097 1.018-1.063 1.552-2.121 1.2C5.445 21.5 3.31 19.151 2.73 17.955c-.157-.319-.143-.635.045-.881.121-.161.327-.296 4.096-1.67l1.124-.41c.363-.133.767-.007 1.021.319.254.326.27.762.04 1.082l-.68.923c-1.146 1.545-1.328 1.858-1.39 2.473zm-5.32-8.574c-1.001-.36-1.305-1.396-.806-2.396.97-1.96 3.43-4.012 4.763-4.313.358-.081.692.011.907.254.14.16.254.41.358 3.87l.036 1.196c.012.389-.219.746-.588.912-.37.166-.788.09-1.07-.193l-.871-.875c-2.813-2.824-3.04-2.974-3.191-3.021zM8.617 3.34C8.974 2.427 9.994 2.101 11 2.52c1.93.8 3.88 3.278 4.074 4.638.056.385-.065.716-.317.906-.164.124-.4.204-3.868-.16l-1.195-.123c-.387-.04-.702-.298-.804-.659-.103-.361.012-.755.299-.993l.916-.753C12.25 3.814 12.467 3.62 12.45 3c0 0-1.66.165-3.833.34z" />
  </svg>
);

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'fill-[#C9963C] text-[#C9963C]' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════════════════════════════════════ */}
      {/*  HERO                                                      */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[600px] flex items-end">
        {/* Background — replace with your best food/restaurant photo */}
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
          alt="Beautiful spread of authentic Thai dishes"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-28">
          <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Authentic · Traditional · Heartfelt
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold leading-tight max-w-3xl">
            A Taste of
            <br />
            <span className="text-[#C9963C]">Thailand</span>,
            <br />
            at Home.
          </h1>
          <p className="mt-6 text-white/80 text-lg sm:text-xl max-w-xl leading-relaxed">
            Family recipes passed down through generations, crafted fresh every day
            with the finest ingredients.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-[#8B1A1A] hover:bg-[#A52020] text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
            >
              View Our Menu <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full border border-white/30 transition-all duration-200 text-base"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  QUICK INFO BAR                                            */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="bg-[#1C0F07] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <MapPin className="h-5 w-5 text-[#C9963C] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Location</p>
                {/* TODO: Replace with your real address */}
                <p className="text-sm text-white/90 font-medium">123 Main Street, Anytown CA</p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Clock className="h-5 w-5 text-[#C9963C] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Hours Today</p>
                <p className="text-sm text-white/90 font-medium">11:00 AM – 10:00 PM</p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Phone className="h-5 w-5 text-[#C9963C] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Reservations</p>
                {/* TODO: Replace with your real phone number */}
                <a href="tel:+15551234567" className="text-sm text-white/90 font-medium hover:text-[#C9963C] transition-colors">
                  (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  FEATURED DISHES                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              Chef's Selection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C0F07] font-bold mb-4">
              Guest Favorites
            </h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <div
                key={dish.name}
                className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="img-zoom-wrap aspect-[4/3] relative">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-xl font-bold text-[#1C0F07]">{dish.name}</h3>
                    <span className="shrink-0 text-[#8B1A1A] font-semibold text-sm mt-1">{dish.price}</span>
                  </div>
                  <p className="mt-2 text-[#5C3D28]/70 text-sm leading-relaxed">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-[#8B1A1A] font-semibold hover:text-[#A52020] transition-colors duration-200 text-base"
            >
              Explore the Full Menu <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  OUR STORY TEASER                                          */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#1C0F07] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold leading-snug mb-6">
                A Family Recipe,
                <br />
                <span className="text-[#C9963C]">Two Decades</span> Strong.
              </h2>
              <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-4">
                Thai Garden was born from a suitcase of spices, a grandmother's handwritten recipe book,
                and an unshakeable belief that food is how we love each other.
              </p>
              <p className="text-white/55 text-base leading-relaxed mb-8">
                When Malee and Somchai opened our doors in 2005, they brought with them the flavors of
                Chiang Mai — not just the recipes, but the spirit of Thai hospitality. Today, their
                children carry that tradition forward, one bowl at a time.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#C9963C] hover:bg-[#B8852E] text-[#1C0F07] font-semibold px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Read Our Full Story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Photo with floating quote */}
            <div className="relative h-[400px] lg:h-[520px]">
              <div className="img-zoom-wrap absolute inset-0 rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                  alt="Restaurant interior with warm lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C0F07]/60 to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-[#1C0F07]/90 backdrop-blur-sm rounded-xl p-5 border border-[#C9963C]/30">
                <p className="font-serif text-[#C9963C] text-lg font-bold mb-1">"Cooking with love."</p>
                <p className="text-white/60 text-sm">— Malee, Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  REVIEWS                                                   */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#FEF3E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#8B1A1A] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              What Guests Say
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C0F07] font-bold mb-4">
              Loved by the Community
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <StarRating rating={5} />
              <span className="text-[#1C0F07]/55 text-sm font-medium">4.9 out of 5 · 300+ reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <StarRating rating={review.rating} />
                <p className="mt-4 text-[#1C0F07]/75 text-sm leading-relaxed flex-1 italic">
                  "{review.text}"
                </p>
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#1C0F07] text-sm">{review.name}</p>
                    <p className="text-[#1C0F07]/40 text-xs">{review.date}</p>
                  </div>
                  <span className="text-xs font-medium text-[#8B1A1A] bg-[#8B1A1A]/10 px-3 py-1 rounded-full">
                    {review.source}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={YELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#D32323] hover:bg-[#BF1E1E] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200 text-sm"
            >
              <YelpIcon />
              Read All Reviews on Yelp
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  GALLERY PREVIEW                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              Experience
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C0F07] font-bold">
              See it to believe it
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
            {galleryPreviews.map((photo, i) => (
              <div
                key={i}
                className={`img-zoom-wrap relative rounded-xl overflow-hidden ${
                  photo.tall ? 'row-span-2' : ''
                }`}
                style={{ height: photo.tall ? '420px' : '200px' }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-[#8B1A1A] font-semibold hover:text-[#A52020] transition-colors duration-200"
            >
              View Full Gallery <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  FINAL CTA                                                 */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Restaurant ambiance"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1C0F07]/82" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-4">
            Ready for an Unforgettable Evening?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Reserve your table and let us take care of the rest.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#C9963C] hover:bg-[#B8852E] text-[#1C0F07] font-bold px-8 py-4 rounded-full transition-colors duration-200"
            >
              Make a Reservation
            </Link>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-semibold px-8 py-4 rounded-full border border-white/30 transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
