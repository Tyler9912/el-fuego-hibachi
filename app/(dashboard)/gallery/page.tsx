// Gallery page — CSS grid with varied sizing for visual interest
// Replace image src values with your own photos from the Wix export
// or place files in /public/images/gallery/ and use "/images/gallery/filename.jpg"

import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Gallery | Thai Garden',
  description: 'A visual journey through our dishes, restaurant, and community.',
};

// TODO: Replace these with your own photos.
// "wide: true" makes the photo span 2 columns + 2 rows for visual variety.
const photos = [
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80',
    alt: 'Thai food spread',
    wide: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=600&q=80',
    alt: 'Thai curry',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    alt: 'Pad Thai noodles',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',
    alt: 'Thai dish plating',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=80',
    alt: 'Tom Yum soup',
    wide: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80',
    alt: 'Thai spices and herbs',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Restaurant interior',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    alt: 'Chef at work',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=900&q=80',
    alt: 'Restaurant ambiance at night',
    wide: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=600&q=80',
    alt: 'Thai iced tea',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=600&q=80',
    alt: 'Fresh Thai ingredients',
    wide: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1535400255456-984b5bf64f57?w=600&q=80',
    alt: 'Thai dessert',
    wide: false,
  },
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
            A glimpse into the flavors, spaces, and moments that make Thai Garden special.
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
