'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import Image from 'next/image';

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  category: string;
  width: number;
  height: number;
  featured?: boolean;
};

export default function ImageGallery({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowLeft') {
        setSelected((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }
      if (event.key === 'ArrowRight') {
        setSelected((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected, images.length]);

  const showPrevious = () =>
    setSelected((current) =>
      current === null ? null : (current - 1 + images.length) % images.length,
    );
  const showNext = () =>
    setSelected((current) =>
      current === null ? null : (current + 1) % images.length,
    );

  return (
    <>
      <div className="photo-gallery">
        {images.map((image, index) => (
          <figure
            className={
              image.featured
                ? 'gallery-card gallery-card-featured'
                : 'gallery-card'
            }
            key={image.src}
          >
            <button
              type="button"
              className="gallery-open"
              onClick={() => setSelected(index)}
              aria-label={`Amplia la fotografia: ${image.caption}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={index < 2 ? 'eager' : 'lazy'}
              />
              <span className="gallery-expand" aria-hidden="true">
                <Expand size={17} />
              </span>
            </button>
            <figcaption>
              <span>{image.caption}</span>
              <small>{image.category}</small>
            </figcaption>
          </figure>
        ))}
      </div>

      {selected !== null && (
        <dialog
          open
          className="gallery-lightbox"
          aria-modal="true"
          aria-label="Fotografia ampliada"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelected(null)}
            aria-label="Tanca la fotografia"
            autoFocus
          >
            <X />
          </button>
          <button
            type="button"
            className="lightbox-arrow lightbox-previous"
            onClick={showPrevious}
            aria-label="Fotografia anterior"
          >
            <ArrowLeft />
          </button>
          <figure className="lightbox-content">
            <Image
              src={images[selected].src}
              alt={images[selected].alt}
              width={images[selected].width}
              height={images[selected].height}
            />
            <figcaption>
              <span>{images[selected].caption}</span>
              <small>
                {images[selected].category} · {selected + 1}/{images.length}
              </small>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={showNext}
            aria-label="Fotografia següent"
          >
            <ArrowRight />
          </button>
        </dialog>
      )}
    </>
  );
}
