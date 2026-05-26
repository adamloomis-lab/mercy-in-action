import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Img = { src: string; alt: string };

export default function ImageGallery({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setOpen(i)}
            className="aspect-[4/3] overflow-hidden rounded-lg group"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          onClick={() => setOpen(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/80 hover:text-white"
            aria-label="Close"
            onClick={() => setOpen(null)}
          >
            <X size={32} />
          </button>
          <button
            className="absolute left-4 md:left-8 text-white/80 hover:text-white"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
            }}
          >
            <ChevronLeft size={40} />
          </button>
          <figure className="max-w-[90vw] max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[open].src}
              alt={images[open].alt}
              className="max-w-[90vw] max-h-[80vh] object-contain"
            />
            <figcaption className="text-center text-white/70 mt-3 text-sm">
              {images[open].alt} · {open + 1} / {images.length}
            </figcaption>
          </figure>
          <button
            className="absolute right-4 md:right-8 text-white/80 hover:text-white"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((i) => (i === null ? i : (i + 1) % images.length));
            }}
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </>
  );
}
