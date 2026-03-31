// Home page — hero, info bar, featured dishes, story teaser, reviews, gallery preview, CTA

import Image from 'next/image';
import { Star, MapPin, Clock, Phone, ArrowRight, ChevronRight, Mail } from 'lucide-react';

const YELP_URL = 'https://www.yelp.com/search?find_desc=El+Fuego+Hibachi&find_loc=Las+Vegas+NV';

// ── Reviews ── Placeholder reviews — replace with real ones as they come in ──
const reviews = [
  {
    id: 1,
    name: 'Maria R.',
    rating: 5,
    date: 'Recent',
    text: "Came in on opening week and was absolutely blown away. The steak was perfectly cooked and the portions are massive. The orange sauce is addictive. Will be back every week.",
    source: 'Google',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    date: 'Recent',
    text: "If you've had El Fuego Picante's food truck, you already know the quality. This sit-down spot takes it to another level. The hibachi bowl is insane — rich, savory, perfectly seasoned.",
    source: 'Google',
  },
  {
    id: 3,
    name: 'Sandra L.',
    rating: 5,
    date: 'Recent',
    text: "Finally a hibachi spot on this side of town that doesn't disappoint. The Surf & Turf combo was worth every penny. Great vibe, friendly staff, fast service.",
    source: 'Yelp',
  },
];

// ── Featured dishes ── Real El Fuego Hibachi menu items ─────────────────────
const featuredDishes = [
  {
    name: 'King Kong Special',
    description: 'Filet Mignon, Lobster Tail, Shrimp & Scallops — the full experience. All plates served with fried rice & fresh vegetables.',
    price: 'Ask for price',
    image: '/images/gallery/hibachi-platter-1.webp',
  },
  {
    name: 'Hibachi Duo',
    description: 'Choose any 2 proteins: NY Steak, Filet Mignon, Lobster Tail, Salmon, Scallops, or Shrimp. Served with fried rice & vegetables.',
    price: 'Varies by protein',
    image: '/images/gallery/hibachi-bowl-1.webp',
  },
  {
    name: 'Yakisoba Noodle Bowl',
    description: 'Savory Japanese-style stir-fried noodles with your choice of Veggie, Chicken, Steak, Shrimp, or Scallops. Try the Drunken Noodles 🌶️',
    price: 'Varies by protein',
    image: '/images/gallery/hibachi-combo.jpg',
  },
];

// Gallery preview — 4 food photos (expand as real hibachi photos arrive)
const galleryPreviews = [
  { src: '/images/gallery/hibachi-platter-1.webp', alt: 'Steak & shrimp hibachi platter', tall: true  },
  { src: '/images/gallery/hibachi-bowl-1.webp',    alt: 'Hibachi rice bowl',               tall: false },
  { src: '/images/gallery/hibachi-combo.jpg',      alt: 'Surf & turf combo plate',         tall: false },
  { src: '/images/gallery/hibachi-platter-2.jpg',  alt: 'Hibachi platter no sauce',        tall: false },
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
          className={`h-4 w-4 ${i < rating ? 'fill-[#e8420a] text-[#e8420a]' : 'text-gray-600'}`}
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
        <Image
          src="/images/gallery/mural.png"
          alt="El Fuego Hibachi restaurant mural"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient so text pops over the food photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

        {/* Logo in top-left corner */}
        <div className="absolute top-6 left-6 z-20">
          <Image
            src="/images/logo.jpg"
            alt="El Fuego Hibachi logo"
            width={72}
            height={72}
            className="rounded-full object-contain"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-28">
          <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Las Vegas · Wyoming Ave · Hibachi
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold leading-tight max-w-3xl">
            The Flame
            <br />
            <span className="text-[#e8420a]">Is Always</span>
            <br />
            On.
          </h1>
          <p className="mt-6 text-white/80 text-lg sm:text-xl max-w-xl leading-relaxed">
            From the team behind El Fuego Picante — now grilling hibachi fresh to order
            in the heart of Las Vegas.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#dishes"
              className="inline-flex items-center gap-2 bg-[#e8420a] hover:bg-[#cc3a09] text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
            >
              View Our Menu <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href="https://maps.google.com/maps?q=105+W+Wyoming+Ave,+Las+Vegas,+NV+89102"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-full border border-white/30 transition-all duration-200 text-base"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  QUICK INFO BAR                                            */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="bg-[#0f0f0f] border-t border-white/10 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <MapPin className="h-5 w-5 text-[#e8420a] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Location</p>
                <p className="text-sm text-white/90 font-medium">105 W Wyoming Ave, Las Vegas, NV 89102</p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Clock className="h-5 w-5 text-[#e8420a] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Hours</p>
                <p className="text-sm text-white/90 font-medium">
                  Mon–Thu 11am–9pm · Fri–Sat 11am–10pm · Sun 12pm–8pm
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Phone className="h-5 w-5 text-[#e8420a] shrink-0" />
              <div>
                <p className="text-xs text-white/50 uppercase tracking-wider">Call Us</p>
                <a href="tel:+17025825132" className="text-sm text-white/90 font-medium hover:text-[#e8420a] transition-colors">
                  (702) 582-5132
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  FEATURED DISHES                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section id="dishes" className="py-20 lg:py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              Off the Grill
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-4">
              Guest Favorites
            </h2>
            {/* Flame divider */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-16 bg-[#e8420a]/40" />
              <span className="text-[#e8420a] text-lg">🔥</span>
              <div className="h-px w-16 bg-[#e8420a]/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish) => (
              <div
                key={dish.name}
                className="group rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/5 hover:border-[#e8420a]/30 shadow-md hover:shadow-xl transition-all duration-300"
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
                    <h3 className="font-serif text-xl font-bold text-white">{dish.name}</h3>
                    <span className="shrink-0 text-[#e8420a] font-semibold text-sm mt-1">{dish.price}</span>
                  </div>
                  <p className="mt-2 text-white/50 text-sm leading-relaxed">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="tel:+17025825132"
              className="inline-flex items-center gap-2 text-[#e8420a] font-semibold hover:text-[#ff5520] transition-colors duration-200 text-base"
            >
              Call to ask about pricing <ChevronRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  OUR STORY TEASER                                          */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-[#0a0a0a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold leading-snug mb-6">
                From the Streets
                <br />
                <span className="text-[#e8420a]">to the Grill.</span>
              </h2>
              <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-4">
                El Fuego started as a food truck — a passion project built on fire, flavor, and late
                nights feeding the city. El Fuego Picante proved that Las Vegas was hungry for something
                real.
              </p>
              <p className="text-white/50 text-base leading-relaxed mb-8">
                El Fuego Hibachi is the next chapter. A sit-down experience built on the same obsession
                with quality and heat — hibachi cooked to order, every plate made with intention.
                Same fire. New flame.
              </p>
              <a
                href="tel:+17025825132"
                className="inline-flex items-center gap-2 bg-[#e8420a] hover:bg-[#cc3a09] text-white font-semibold px-7 py-3.5 rounded-full transition-colors duration-200"
              >
                Call Us <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Photo with floating quote */}
            <div className="relative h-[400px] lg:h-[520px]">
              <div className="img-zoom-wrap absolute inset-0 rounded-2xl overflow-hidden">
                <Image
                  src="/images/gallery/hibachi-platter-2.jpg"
                  alt="El Fuego hibachi platter up close"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-black/85 backdrop-blur-sm rounded-xl p-5 border border-[#e8420a]/30">
                <p className="font-serif text-[#e8420a] text-lg font-bold mb-1">"Every plate gets the same fire."</p>
                <p className="text-white/60 text-sm">— El Fuego Hibachi, Las Vegas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  REVIEWS                                                   */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section id="reviews" className="py-20 lg:py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              What Guests Say
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-4">
              The People Have Spoken
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <StarRating rating={5} />
              <span className="text-white/40 text-sm font-medium">5.0 · New &amp; Climbing</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-7 shadow-sm hover:border-[#e8420a]/20 transition-all duration-300 flex flex-col"
              >
                <StarRating rating={review.rating} />
                <p className="mt-4 text-white/60 text-sm leading-relaxed flex-1 italic">
                  "{review.text}"
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white text-sm">{review.name}</p>
                    <p className="text-white/30 text-xs">{review.date}</p>
                  </div>
                  <span className="text-xs font-medium text-[#e8420a] bg-[#e8420a]/10 px-3 py-1 rounded-full">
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
              Find Us on Yelp
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  GALLERY PREVIEW                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section id="gallery" className="py-20 lg:py-28 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              Fresh Off the Flame
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold">
              See it to believe it
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
            {galleryPreviews.map((photo, i) => (
              <div
                key={i}
                className={`img-zoom-wrap relative rounded-xl overflow-hidden border border-white/5 ${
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
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/*  FINAL CTA                                                 */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery/hibachi-bowl-1.webp"
          alt="El Fuego Hibachi bowl"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/85" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#e8420a] text-sm font-medium tracking-[0.3em] uppercase mb-4">
            Come Eat
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold mb-4">
            Ready to Feel the Heat?
          </h2>
          <p className="text-white/60 text-lg mb-8">
            Walk in, call ahead, or hit us on Google Maps.
            105 W Wyoming Ave, Las Vegas, NV 89102.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+17025825132"
              className="inline-flex items-center gap-2 bg-[#e8420a] hover:bg-[#cc3a09] text-white font-bold px-8 py-4 rounded-full transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              (702) 582-5132
            </a>
            <a
              href="mailto:elfuegopicante@gmail.com"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-full border border-white/20 transition-colors duration-200"
            >
              <Mail className="h-4 w-4" />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
