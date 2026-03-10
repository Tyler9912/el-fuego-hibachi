// Gallery page — CSS grid with varied sizing for visual interest
// Replace image src values with your own photos from the Wix export
// or place files in /public/images/gallery/ and use "/images/gallery/filename.jpg"

import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Gallery | Thai Garden',
  description: 'A visual journey through our dishes, restaurant, and community.',
};

// All 48 real DE Thai Kitchen 2 photos — "wide: true" = 2-col × 2-row feature tile
const photos = [
  { src: '/images/gallery/IMG_5577.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_0809.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_0812.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_0813.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_1417.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_1896.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_1897.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_1901.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_1902.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2087.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2088.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2090.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_2091.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2370.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2373.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2374.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2884.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2886.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_2887.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_2888.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_3188.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_3522.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_3523.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_3606.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_3614.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_5244.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_5245.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_5248.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_5578.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_5579.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_6081.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6123.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6351.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6353.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6582.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6583.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_6585.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6586.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6587.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_6947.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_7071.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_7075.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: true  },
  { src: '/images/gallery/IMG_7238.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_8280.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_9135.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/IMG_9136.jpg',  alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/65699002857__5B0836F2-CBC4-4BE4-A608-B95ED1BD9322.fullsizerender.jpg', alt: 'DE Thai Kitchen 2 dish', wide: false },
  { src: '/images/gallery/69714918483__D1EC2A64-8499-4D24-818D-C514AC8EA647.fullsizerender.jpg', alt: 'DE Thai Kitchen 2 dish', wide: false },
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
