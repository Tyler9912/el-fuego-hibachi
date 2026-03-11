// Gallery page — CSS grid with varied sizing for visual interest
// Replace image src values with your own photos from the Wix export
// or place files in /public/images/gallery/ and use "/images/gallery/filename.jpg"

import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Gallery | DE Thai Kitchen 2',
  description: 'A visual journey through our dishes, restaurant, and community.',
};

// Photos array — built from exactly what's in /public/images/gallery/
// wide: true = 2-col × 2-row feature tile

const photos = [
  // ── Feature spreads ───────────────────────────────────────────────────────
  { src: '/images/gallery/Feast.jpg',                                        alt: 'Feast spread',              wide: true  },
  { src: '/images/gallery/Boat Noodle, Crying tiger, pad thai shrimnp.jpg',  alt: 'Boat noodle spread',        wide: true  },
  { src: '/images/gallery/Curry, Rice, Noodle.jpg',                          alt: 'Curry, rice & noodles',     wide: true  },
  { src: '/images/gallery/Rice, Noodle, Appetizer.jpg',                      alt: 'Rice, noodle & appetizer',  wide: true  },
  { src: '/images/gallery/3 dishes, Shrimp See Eiw.jpg',                     alt: 'Shrimp Pad See Eiw spread', wide: true  },
  { src: '/images/gallery/Pad thai - Panang Curry.jpg',                      alt: 'Pad Thai & Panang Curry',   wide: true  },
  { src: '/images/gallery/Catering.jpg',                                      alt: 'Catering spread',           wide: true  },
  { src: '/images/gallery/Interior Ambiance.jpg',                             alt: 'Restaurant interior',       wide: true  },
  { src: '/images/gallery/DE after dark.jpg',                                 alt: 'DE Thai after dark',        wide: true  },

  // ── Noodles ───────────────────────────────────────────────────────────────
  { src: '/images/gallery/Pad Thai.jpg',                                      alt: 'Pad Thai',                  wide: false },
  { src: '/images/gallery/Chicken pad thai.jpg',                              alt: 'Chicken Pad Thai',          wide: false },
  { src: '/images/gallery/Drunken Noodles.jpg',                               alt: 'Drunken Noodles',           wide: false },
  { src: '/images/gallery/Pad See Eiw.jpg',                                   alt: 'Pad See Eiw',               wide: false },
  { src: '/images/gallery/Pad See Eiw 1.jpg',                                 alt: 'Pad See Eiw',               wide: false },
  { src: '/images/gallery/Pad See Eiw 2.jpg',                                 alt: 'Pad See Eiw',               wide: false },
  { src: '/images/gallery/Pad See Eiw 3.jpg',                                 alt: 'Pad See Eiw',               wide: false },
  { src: '/images/gallery/Shrimp Pad See Eiw.jpg',                            alt: 'Shrimp Pad See Eiw',        wide: false },
  { src: '/images/gallery/Ka na pad thai 1.jpg',                              alt: 'Ka Na Pad Thai',            wide: false },
  { src: '/images/gallery/Kua Gai Noodles.jpg',                               alt: 'Kua Gai Noodles',           wide: false },
  { src: '/images/gallery/Pad won sen.jpg',                                    alt: 'Pad Won Sen',               wide: false },
  { src: '/images/gallery/Vermicelli.jpg',                                     alt: 'Vermicelli',                wide: false },
  { src: '/images/gallery/Sukiyaki.jpg',                                       alt: 'Sukiyaki',                  wide: false },
  { src: '/images/gallery/Boat Noodle.jpg',                                    alt: 'Boat Noodle',               wide: false },
  { src: '/images/gallery/Boat noodle 1.jpg',                                  alt: 'Boat Noodle',               wide: false },
  { src: '/images/gallery/Boat Noodle 2.jpg',                                  alt: 'Boat Noodle',               wide: false },
  { src: '/images/gallery/Boat noodle 3.jpg',                                  alt: 'Boat Noodle',               wide: false },
  { src: '/images/gallery/Boat Noodle 5.jpg',                                  alt: 'Boat Noodle',               wide: false },

  // ── Curries & rice ────────────────────────────────────────────────────────
  { src: '/images/gallery/Kao Soi.jpg',                                        alt: 'Kao Soi',                   wide: false },
  { src: '/images/gallery/Kao Soi 1.jpg',                                      alt: 'Kao Soi',                   wide: false },
  { src: '/images/gallery/Kao Soi 2.jpg',                                      alt: 'Kao Soi',                   wide: false },
  { src: '/images/gallery/Kao Soi Chicken.jpg',                                alt: 'Chicken Kao Soi',           wide: false },
  { src: '/images/gallery/Chicken Kao Soi.jpg',                                alt: 'Chicken Kao Soi',           wide: false },
  { src: '/images/gallery/Kao Soi beef.jpg',                                   alt: 'Beef Kao Soi',              wide: false },
  { src: '/images/gallery/Chicken Red Curry.jpg',                              alt: 'Chicken Red Curry',         wide: false },
  { src: '/images/gallery/Red Curry.jpg',                                      alt: 'Red Curry',                 wide: false },
  { src: '/images/gallery/Prik King.jpg',                                      alt: 'Prik King',                 wide: false },
  { src: '/images/gallery/Panang Curry Larb Salad.jpg',                        alt: 'Panang Curry',              wide: false },
  { src: '/images/gallery/Fried Rice.jpg',                                     alt: 'Fried Rice',                wide: false },
  { src: '/images/gallery/Fried Rice 1.jpg',                                   alt: 'Fried Rice',                wide: false },
  { src: '/images/gallery/Crab Fried Rice.jpg',                                alt: 'Crab Fried Rice',           wide: false },
  { src: '/images/gallery/Chicken Thai Fried Rice 1.jpg',                      alt: 'Thai Fried Rice',           wide: false },
  { src: '/images/gallery/Thai fried rice 1.jpg',                              alt: 'Thai Fried Rice',           wide: false },
  { src: '/images/gallery/Tom Yum Fried Rice.jpg',                             alt: 'Tom Yum Fried Rice',        wide: false },
  { src: '/images/gallery/Pineapple fried rice.jpg',                           alt: 'Pineapple Fried Rice',      wide: false },
  { src: '/images/gallery/Kanom Jeen Nam Ya Pu.jpg',                           alt: 'Kanom Jeen',                wide: false },
  { src: '/images/gallery/Rice noodle 2 plates.jpg',                           alt: 'Rice Noodles',              wide: false },
  { src: '/images/gallery/Kao man gai.jpg',                                    alt: 'Kao Man Gai',               wide: false },
  { src: '/images/gallery/Kao mun Gai.jpg',                                    alt: 'Kao Mun Gai',               wide: false },

  // ── Stir-fry & entrées ────────────────────────────────────────────────────
  { src: '/images/gallery/Spicy Basil.jpg',                                    alt: 'Spicy Basil',               wide: false },
  { src: '/images/gallery/Spicy Basil with egg.jpg',                           alt: 'Spicy Basil with Egg',      wide: false },
  { src: '/images/gallery/Spicy Basil - Tea.jpg',                              alt: 'Spicy Basil & Thai Tea',    wide: false },
  { src: '/images/gallery/Pad Gra Pow.jpg',                                    alt: 'Pad Gra Pow',               wide: false },
  { src: '/images/gallery/Ka na moo grob.jpg',                                 alt: 'Ka Na Moo Grob',            wide: false },
  { src: '/images/gallery/Kana Moo Grob.jpg',                                  alt: 'Kana Moo Grob',             wide: false },
  { src: '/images/gallery/Seafood Special Pad Kee Mao.jpg',                    alt: 'Seafood Pad Kee Mao',       wide: false },

  // ── Meats & proteins ──────────────────────────────────────────────────────
  { src: '/images/gallery/Crying tiger 1.jpg',                                 alt: 'Crying Tiger',              wide: false },
  { src: '/images/gallery/Beef Waterfall.jpg',                                 alt: 'Beef Waterfall',            wide: false },
  { src: '/images/gallery/beef Nam tok.jpg',                                   alt: 'Beef Nam Tok',              wide: false },
  { src: '/images/gallery/Beef Salad.jpg',                                     alt: 'Beef Salad',                wide: false },
  { src: '/images/gallery/Beef Jerky.jpg',                                     alt: 'Beef Jerky',                wide: false },
  { src: '/images/gallery/Beef Jerky 2.jpg',                                   alt: 'Beef Jerky',                wide: false },
  { src: '/images/gallery/Isaan Sausage.jpg',                                  alt: 'Isaan Sausage',             wide: false },
  { src: '/images/gallery/Issan sausage.jpg',                                  alt: 'Isaan Sausage',             wide: false },
  { src: '/images/gallery/River Prawn.jpg',                                    alt: 'River Prawn',               wide: false },
  { src: '/images/gallery/River Prawn 2.jpg',                                  alt: 'River Prawn',               wide: false },
  { src: '/images/gallery/Spicy Catfish.jpg',                                  alt: 'Spicy Catfish',             wide: false },
  { src: '/images/gallery/Spicy Catfish 1.jpg',                                alt: 'Spicy Catfish',             wide: false },
  { src: '/images/gallery/Catfish Disk.jpg',                                   alt: 'Catfish Dish',              wide: false },
  { src: '/images/gallery/Chicken Wings.jpg',                                  alt: 'Chicken Wings',             wide: false },

  // ── Salads & larb ─────────────────────────────────────────────────────────
  { src: '/images/gallery/Larb 1.jpg',                                         alt: 'Larb',                      wide: false },
  { src: '/images/gallery/Chicken larb.jpg',                                   alt: 'Chicken Larb',              wide: false },
  { src: '/images/gallery/Moo Larb.jpg',                                       alt: 'Moo Larb',                  wide: false },
  { src: '/images/gallery/Issan beef larb.jpg',                                alt: 'Isaan Beef Larb',           wide: false },
  { src: '/images/gallery/Papaya Salad.jpg',                                   alt: 'Papaya Salad',              wide: false },
  { src: '/images/gallery/Shrimp Papaya.jpg',                                  alt: 'Shrimp Papaya Salad',       wide: false },

  // ── Appetizers ────────────────────────────────────────────────────────────
  { src: '/images/gallery/Chicken Satay 1.jpg',                                alt: 'Chicken Satay',             wide: false },
  { src: '/images/gallery/Chicken Satay 2.jpg',                                alt: 'Chicken Satay',             wide: false },
  { src: '/images/gallery/Spring Rolls 1.jpg',                                 alt: 'Spring Rolls',              wide: false },
  { src: '/images/gallery/Crab Rangoon.jpg',                                   alt: 'Crab Rangoon',              wide: false },
  { src: '/images/gallery/Crab Rangoon 1.jpg',                                 alt: 'Crab Rangoon',              wide: false },
  { src: '/images/gallery/Calamari.jpg',                                       alt: 'Calamari',                  wide: false },
  { src: '/images/gallery/Fried Tofu.jpg',                                     alt: 'Fried Tofu',                wide: false },
  { src: '/images/gallery/Fried Tofu -  Jesse L..jpg',                         alt: 'Fried Tofu',                wide: false },
  { src: '/images/gallery/Veggie Eggroll.jpg',                                 alt: 'Veggie Eggroll',            wide: false },

  // ── Desserts ──────────────────────────────────────────────────────────────
  { src: '/images/gallery/Mango Sticky Rice 1.jpg',                            alt: 'Mango Sticky Rice',         wide: false },
  { src: '/images/gallery/Mango Sticky Rice 2.jpg',                            alt: 'Mango Sticky Rice',         wide: false },
  { src: '/images/gallery/Mango sticky rice.jpg',                              alt: 'Mango Sticky Rice',         wide: false },
  { src: '/images/gallery/Coconut Ice Cream 1.jpg',                            alt: 'Coconut Ice Cream',         wide: false },
  { src: '/images/gallery/Coconut Ice Cream 2.jpg',                            alt: 'Coconut Ice Cream',         wide: false },
  { src: '/images/gallery/Coconut Ice Cream Roti.jpg',                         alt: 'Coconut Ice Cream & Roti',  wide: false },
  { src: '/images/gallery/Roti.jpg',                                           alt: 'Roti',                      wide: false },
  { src: '/images/gallery/Roti 2.jpg',                                         alt: 'Roti',                      wide: false },
  { src: '/images/gallery/Fried rolled banana with coconut ice cream.jpg',     alt: 'Banana Fritters & Ice Cream', wide: false },
  { src: '/images/gallery/Cheese cake.jpg',                                    alt: 'Cheesecake',                wide: false },

  // ── Drinks ────────────────────────────────────────────────────────────────
  { src: '/images/gallery/Green thai tae.jpg',                                 alt: 'Green Thai Tea',            wide: false },
  { src: '/images/gallery/Thai Tea - Sign.jpg',                                alt: 'Thai Tea',                  wide: false },

  // ── Restaurant & ambiance ─────────────────────────────────────────────────
  { src: '/images/gallery/Outside Storefront.jpg',                             alt: 'Storefront',                wide: false },
  { src: '/images/gallery/Front of shop.jpg',                                  alt: 'Front of shop',             wide: false },
  { src: '/images/gallery/Lobby.jpg',                                          alt: 'Lobby',                     wide: false },
  { src: '/images/gallery/Front Counter.jpg',                                  alt: 'Front counter',             wide: false },
  { src: '/images/gallery/Front desk.jpg',                                     alt: 'Front desk',                wide: false },
  { src: '/images/gallery/Interior front counter.jpg',                         alt: 'Interior',                  wide: false },
  { src: '/images/gallery/Ambiance 3.jpg',                                     alt: 'Restaurant ambiance',       wide: false },
  { src: '/images/gallery/DE at night.jpg',                                    alt: 'DE Thai at night',          wide: false },
  { src: '/images/gallery/Mural.jpg',                                          alt: 'Restaurant mural',          wide: false },
  { src: '/images/gallery/Fish Mural.jpg',                                     alt: 'Fish mural',                wide: false },
  { src: '/images/gallery/Logo Sign.jpg',                                      alt: 'DE Thai Kitchen 2 sign',    wide: false },
  { src: '/images/gallery/Logo Sign, Light Fixture.jpg',                       alt: 'Sign & light fixture',      wide: false },
  { src: '/images/gallery/Logo chair.jpg',                                     alt: 'Branded chair',             wide: false },
  { src: '/images/gallery/Logo sign - box.jpg',                                alt: 'Sign box',                  wide: false },
  { src: '/images/gallery/Best of Las Vegas.jpg',                              alt: 'Best of Las Vegas award',   wide: false },

  // ── Additional photos ─────────────────────────────────────────────────────
  { src: '/images/gallery/IMG_0809.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_0812.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_0813.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_1417.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_1896.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_1897.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_1901.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_1902.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2087.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2088.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2090.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2091.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2370.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2373.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2374.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2884.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2886.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2887.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_2888.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_3188.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_3522.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_3523.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_3606.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_3614.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5244.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5245.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5248.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5577.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5578.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_5579.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6081.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6123.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6351.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6353.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6582.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6583.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6585.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6586.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6587.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_6947.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_7071.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_7075.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_7238.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_8280.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_9135.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
  { src: '/images/gallery/IMG_9136.jpg',   alt: 'DE Thai Kitchen 2', wide: false },
];

export default function GalleryPage() {
  return (
    <div className="bg-[#FFFDF9] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center py-12 lg:py-16">
          <p className="text-[#C9963C] text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Visual Story
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#1C0F07] font-bold mb-4">
            Gallery
          </h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#5C3D28]/70 max-w-md mx-auto">
            A glimpse into the flavors, spaces, and moments that make DE Thai Kitchen 2 special.
          </p>
        </div>

        {/* Photo grid — auto rows with wide items spanning 2×2 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-3 lg:gap-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`img-zoom-wrap relative rounded-xl overflow-hidden group cursor-pointer ${
                photo.wide ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes={
                  photo.wide
                    ? '(max-width: 768px) 100vw, 66vw'
                    : '(max-width: 768px) 50vw, 25vw'
                }
              />
              {/* Caption on hover */}
              <div className="absolute inset-0 bg-[#1C0F07]/0 group-hover:bg-[#1C0F07]/55 transition-all duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                <p className="text-white text-sm font-medium translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {photo.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-[#5C3D28]/55 mb-6 text-sm">Want to experience it in person?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#8B1A1A] hover:bg-[#A52020] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200"
          >
            Reserve Your Table
          </Link>
        </div>
      </div>
    </div>
  );
}
