// About / Our Story page — Jompon Chotikamars's journey across Thailand's regions

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';

export const metadata = {
  title: 'Our Story | DE Thai Kitchen 2',
  description: 'The story of Chef Jompon Chotikamars and the regional Thai flavors that inspired DE Thai Kitchen 2.',
};

// The real journey — Bangkok → Trang → Roi Et → Lampang → Las Vegas
const timeline = [
  {
    year: 'Bangkok',
    title: 'Two Worlds at the Table',
    text: "Jompon was born in Bangkok, but the flavors in his home were anything but ordinary. His father hailed from Trang — a southern Thai province near Phuket — which meant every family meal was a bridge between the bold street food of Bangkok and the deeply spiced, coconut-rich traditions of the south.",
  },
  {
    year: 'Age 5',
    title: 'Learning to Cook',
    text: "Every morning before school, his grandmother walked him through the local food market, teaching him how to select the freshest ingredients. By age five, his mother and the family nanny had him cooking. Not watching — actually cooking. Those early lessons became the foundation everything else is built on.",
  },
  {
    year: 'Roi Et',
    title: 'Isaan Summers',
    text: "Jompon spent his summers in Roi Et, a province in northeastern Thailand where his grandmother lived. Far from the city, he explored a lush, wildlife-rich countryside filled with hunting, game, and the earthy, fermented flavors of Isaan cuisine — a food culture that is fiercely its own.",
  },
  {
    year: 'Age 11',
    title: 'Northern Horizons',
    text: "At eleven, he moved again — this time to Lampang in northern Thailand, neighboring Chiang Mai. A completely different climate, culture, and kitchen. The north introduced him to Kao Soi, milder herbs, and mountain-grown ingredients that bear no resemblance to what he grew up with in Bangkok.",
  },
  {
    year: 'Las Vegas',
    title: 'Every Region, One Menu',
    text: "DE Thai Kitchen 2 is the result of a life spent moving through Thailand — Bangkok's streets, southern home cooking, Isaan's raw character, and the north's subtlety. What you find on our menu isn't one style of Thai food. It's all of them.",
  },
];

const values = [
  {
    title: 'Regional Authenticity',
    description: 'Our menu draws from Bangkok, southern Thailand, the Isaan northeast, and the Chiang Mai north — not a single \"Thai food\" stereotype.',
  },
  {
    title: 'Market-Fresh Ingredients',
    description: 'Jompon grew up going to the market every morning. That habit never left. We cook with the freshest ingredients we can source, every day.',
  },
  {
    title: 'Spice Done Right',
    description: 'We respect spice. Our kitchen can dial it up or down, but we never water down the real thing. Just tell your server.',
  },
  {
    title: 'Homemade at Heart',
    description: 'From the curry pastes to the sauces, everything that can be made in-house is made in-house. No shortcuts.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFFDF9]">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <Image
          src="/images/gallery/Outside Storefront.jpg"
          alt="DE Thai Kitchen 2 storefront"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Our Story
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-white font-bold">
            Four Regions.
            <br />One Kitchen.
          </h1>
        </div>
      </section>

      {/* ── Opening narrative ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="img-zoom-wrap relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/gallery/Front Counter.jpg"
                alt="Chef Jompon at the front counter"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <Heart className="h-8 w-8 text-[#C9963C] mb-5" />
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C0F07] font-bold mb-5 leading-snug">
                A menu shaped by a lifetime of moving through Thailand.
              </h2>
              <p className="text-[#5C3D28]/80 text-base leading-loose mb-4">
                Most Thai restaurants represent one regional style. DE Thai Kitchen 2 represents four.
                Chef and owner Jompon Chotikamars grew up crossing Thailand — Bangkok's vibrant street food,
                the bold spiced flavors of the south his father brought from Trang, the earthy Isaan cooking
                of his summers in Roi Et, and the gentler northern cuisine he discovered when he moved to
                Lampang at eleven years old.
              </p>
              <p className="text-[#5C3D28]/70 text-base leading-loose mb-4">
                He didn't choose to study regional Thai food — he lived it. His grandmother walked him
                through the local market every morning before school. His mother and nanny taught him
                to cook at age five. By the time he was a teenager, he had absorbed four distinct
                food cultures without ever realizing it.
              </p>
              <p className="text-[#5C3D28]/70 text-base leading-loose">
                When he opened DE Thai Kitchen 2 in Las Vegas, he put all of it on the menu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-[#1C0F07]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              The Journey
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold">
              From Bangkok to Las Vegas
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-9 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9963C] via-[#C9963C]/40 to-transparent hidden sm:block" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 sm:gap-10">
                  {/* Location / age badge */}
                  <div className="shrink-0 relative z-10">
                    <div className="w-[72px] h-[72px] rounded-full bg-[#C9963C]/10 border border-[#C9963C]/40 flex items-center justify-center">
                      <span className="font-serif text-[#C9963C] text-xs font-bold text-center leading-tight px-1">
                        {item.year}
                      </span>
                    </div>
                  </div>
                  <div className="pt-3">
                    <h3 className="font-serif text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C0F07] font-bold">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-[#FEF3E2] rounded-2xl p-7 border border-[#E8D8C8] hover:border-[#C9963C]/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-[#C9963C]/15 flex items-center justify-center mb-4">
                  <span className="font-serif text-[#C9963C] font-bold text-lg">{i + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1C0F07] mb-2">{v.title}</h3>
                <p className="text-[#5C3D28]/70 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Photo spread ─────────────────────────────────────────── */}
      <section className="pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-3">
            {[
              '/images/gallery/Spicy Basil.jpg',
              '/images/gallery/Pineapple fried rice.jpg',
              '/images/gallery/Boat noodle 1.jpg',
            ].map((src, i) => (
              <div key={i} className="img-zoom-wrap relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src={src}
                  alt={`DE Thai Kitchen 2 dish ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 33vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FEF3E2]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C0F07] font-bold mb-4">
            Come taste the whole country.
          </h2>
          <p className="text-[#5C3D28]/70 text-lg mb-8">
            Every dish on our menu is rooted in a real place and a real memory. We'd love to share them with you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#8B1A1A] hover:bg-[#A52020] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200"
          >
            Reserve a Table <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
