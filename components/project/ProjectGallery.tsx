import Image from 'next/image'
import type { GalleryImage } from '@/lib/types'

interface ProjectGalleryProps {
  images: GalleryImage[]
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {images.map((img, i) => {
        if (img.layout === 'full') {
          return (
            <figure key={i} className="relative w-full aspect-[16/9] overflow-hidden bg-mist">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
              {img.caption && (
                <figcaption className="absolute bottom-4 left-4 type-eyebrow text-bone/70 text-[0.6rem]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          )
        }

        if (img.layout === 'portrait') {
          return (
            <figure
              key={i}
              className="relative w-full md:w-1/2 aspect-[3/4] overflow-hidden bg-mist self-center"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {img.caption && (
                <figcaption className="absolute bottom-4 left-4 type-eyebrow text-bone/70 text-[0.6rem]">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          )
        }

        /* half-left / half-right — pair with adjacent half */
        if (img.layout === 'half-left') {
          const next = images[i + 1]
          if (next && (next.layout === 'half-right' || next.layout === 'half-left')) {
            return null // rendered as part of the pair below
          }
        }

        if (img.layout === 'half-right') {
          const prev = images[i - 1]
          if (prev && (prev.layout === 'half-left' || prev.layout === 'half-right')) {
            return (
              <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <figure className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={prev.src}
                    alt={prev.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {prev.caption && (
                    <figcaption className="absolute bottom-4 left-4 type-eyebrow text-bone/70 text-[0.6rem]">
                      {prev.caption}
                    </figcaption>
                  )}
                </figure>
                <figure className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {img.caption && (
                    <figcaption className="absolute bottom-4 left-4 type-eyebrow text-bone/70 text-[0.6rem]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              </div>
            )
          }
        }

        /* fallback for unpaired halves */
        return (
          <figure key={i} className="relative w-full aspect-[4/3] overflow-hidden bg-mist">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </figure>
        )
      })}
    </div>
  )
}
