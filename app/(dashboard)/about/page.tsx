// About / Our Story page — emotional narrative, timeline, values, photo spread

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';

export const metadata = {
  title: 'Our Story | DE Thai Kitchen 2',
  description: 'Learn about the family, history, and heart behind Thai Garden restaurant.',
};

// TODO: Update with your real restaurant history
const timeline = [
  {
    year: '2002',
    title: 'A Dream Takes Shape',
    text: "Malee Srisawat arrived in California with a suitcase full of dried spices, her mother's handwritten recipe notebook, and a dream she was afraid to speak out loud.",
  },
  {
    year: '2005',
    title: 'Thai Garden Opens',
    text: "With every baht of savings and the help of friends who became family, Malee and her husband Somchai opened the doors of Thai Garden on a rainy Tuesday in October. Fourteen people came. Every single one returned.",
  },
  {
    year: '2010',
    title: 'A Community Institution',
    text: "Five years in, Thai Garden became more than a restaurant — it became a gathering place. Birthdays, anniversaries, first dates. We've been honored to be part of thousands of life stories.",
  },
  {
    year: '2018',
    title: 'The Next Generation',
    text: "Malee and Somchai's children, Priya and Nat, joined the kitchen. They brought new energy while protecting what made Thai Garden special — the recipes, the warmth, the love.",
  },
  {
    year: 'Today',
    title: 'Still Cooking with Heart',
    text: "Two decades on, the same care goes into every dish. We still use Malee's mother's curry paste recipe. We still know most of our regulars by name. And we still believe the best ingredient in any meal is the love you put into it.",
  },
];

const values = [
  {
    title: 'Authenticity',
    description: 'We use traditional Thai ingredients — galangal, kaffir lime leaves, holy basil — sourced with care. No shortcuts, ever.',
  },
  {
    title: 'Freshness',
    description: 'Every sauce, curry paste, and condiment is made in-house daily. Never from a jar.',
  },
  {
    title: 'Community',
    description: 'We are deeply rooted in this neighborhood. We support local, give back locally, and grow together.',
  },
  {
    title: 'Family',
    description: "When you walk through our doors, you are a guest in our home. We take that seriously.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFFDF9]">

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-[55vh] min-h-[400px] flex items-end">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
          alt="Warm restaurant interior"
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
            Cooked with Love,
            <br />Served with Heart.
          </h1>
        </div>
      </section>

      {/* ── Opening narrative ────────────────────────────────────── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="img-zoom-wrap relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
                alt="Chef preparing Thai food with care"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <Heart className="h-8 w-8 text-[#C9963C] mb-5" />
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C0F07] font-bold mb-5 leading-snug">
                Every dish carries a memory from home.
              </h2>
              <p className="text-[#5C3D28]/80 text-base leading-loose mb-4">
                Growing up in Chiang Mai, food was never just sustenance — it was language.
                It was how you said "I missed you," "I'm sorry," "I love you." It was how
                you welcomed a stranger and made them feel like kin.
              </p>
              <p className="text-[#5C3D28]/70 text-base leading-loose mb-4">
                When Malee Srisawat moved to California in 2002, she carried that belief across
                the Pacific. Every spice in her suitcase was a piece of home. Every recipe was
                a thread connecting her to her mother, her grandmother, and the generations before them.
              </p>
              <p className="text-[#5C3D28]/70 text-base leading-loose">
                Thai Garden is that belief made real — a place where strangers become regulars,
                and regulars become family.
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
              Our Journey
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white font-bold">
              Twenty Years in the Making
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-9 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9963C] via-[#C9963C]/40 to-transparent hidden sm:block" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6 sm:gap-10">
                  {/* Year badge */}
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
              'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=600&q=80',
              'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80',
              'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',
            ].map((src, i) => (
              <div key={i} className="img-zoom-wrap relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image
                  src={src}
                  alt={`Thai Garden restaurant photo ${i + 1}`}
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
            Come be part of the story.
          </h2>
          <p className="text-[#5C3D28]/70 text-lg mb-8">
            Every meal is a new chapter. We'd love to share one with you.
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
