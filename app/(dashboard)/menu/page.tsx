// Menu page — filterable by category, spice indicators, vegetarian badge, popular badge

import { menuCategories } from '@/lib/menu-data';
import { Flame, Leaf } from 'lucide-react';

export const metadata = {
  title: 'Menu | DE Thai Kitchen 2',
  description:
    'Explore our full menu of authentic Thai dishes — curries, noodles, soups, salads, and more.',
};

// Renders 1–3 flame icons based on spice level
function SpiceIndicator({ level }: { level: number }) {
  if (!level) return null;
  return (
    <div className="flex items-center gap-0.5" title={`Spice level: ${level}/3`}>
      {Array.from({ length: level }).map((_, i) => (
        <Flame key={i} className="h-3.5 w-3.5 text-[#C9963C]" />
      ))}
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="bg-[#FFFDF9] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Page header ───────────────────────────────────────── */}
        <div className="text-center py-12 lg:py-16">
          <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Authentic Thai Cuisine
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#1C0F07] font-bold mb-4">
            Our Menu
          </h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#5C3D28]/70 max-w-xl mx-auto text-base">
            All dishes are prepared fresh to order using traditional Thai ingredients.
            Ask your server about allergies or custom spice levels.
          </p>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-5 mt-6 text-sm text-[#5C3D28]/60">
            <span className="flex items-center gap-1.5">
              <Leaf className="h-4 w-4 text-green-600" /> Vegetarian
            </span>
            <span className="flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-[#C9963C]" /> Spice level (1–3)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="bg-[#8B1A1A] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                Popular
              </span>
              Guest favorite
            </span>
          </div>
        </div>

        {/* ── Sticky category jump links ────────────────────────── */}
        <div className="sticky top-16 md:top-20 z-20 bg-[#FFFDF9]/95 backdrop-blur-sm py-3 mb-10 border-b border-[#C9963C]/20">
          <div className="flex gap-2 overflow-x-auto pb-1 justify-start md:justify-center">
            {menuCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="shrink-0 flex items-center gap-1.5 text-sm font-medium text-[#5C3D28] hover:text-[#8B1A1A] bg-[#FEF3E2] hover:bg-[#FDDDB8] px-4 py-2 rounded-full transition-all duration-200"
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </a>
            ))}
          </div>
        </div>

        {/* ── Menu sections ─────────────────────────────────────── */}
        <div className="space-y-16">
          {menuCategories.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-36">
              {/* Category heading */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl" role="img" aria-label={category.label}>
                  {category.emoji}
                </span>
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1C0F07] font-bold">
                    {category.label}
                  </h2>
                  <div className="h-0.5 mt-2 w-16 bg-gradient-to-r from-[#C9963C] to-transparent rounded" />
                </div>
              </div>

              {/* Protein pricing note for stir-fry plates */}
              {category.note && (
                <div className="mb-8 bg-[#FEF3E2] border border-[#C9963C]/30 rounded-xl px-5 py-4">
                  <p className="text-[#5C3D28] text-sm font-medium leading-relaxed whitespace-pre-line">
                    {category.note}
                  </p>
                </div>
              )}

              {/* Items grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                {category.items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8D8C8] hover:border-[#C9963C]/50 hover:shadow-md transition-all duration-200 flex justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      {/* Name + badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <h3 className="font-serif text-lg font-bold text-[#1C0F07]">
                          {item.name}
                        </h3>
                        {item.popular && (
                          <span className="bg-[#8B1A1A] text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                            Popular
                          </span>
                        )}
                        {item.vegetarian && (
                          <span title="Vegetarian">
                            <Leaf className="h-4 w-4 text-green-600 shrink-0" />
                          </span>
                        )}
                      </div>
                      <p className="text-[#5C3D28]/70 text-sm leading-relaxed mb-3">
                        {item.description}
                      </p>
                      {item.spice ? <SpiceIndicator level={item.spice} /> : null}
                    </div>
                    {/* Price — use priceDisplay if set, otherwise format the number */}
                    <div className="shrink-0 pt-0.5">
                      <span className="font-bold text-[#8B1A1A] text-base">
                        {item.priceDisplay ?? `$${item.price.toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-[#5C3D28]/45 text-sm mt-16 leading-relaxed">
          Prices subject to change. Please inform your server of any allergies.<br />
          An 18% gratuity is added to parties of 6 or more.
        </p>
      </div>
    </div>
  );
}
