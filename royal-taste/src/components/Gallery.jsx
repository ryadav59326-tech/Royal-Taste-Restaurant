import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { galleryImages } from "../data/restaurantData";

/**
 * Lightbox – Full-screen image viewer with prev/next navigation.
 */
function Lightbox({ images, activeIndex, onClose, onPrev, onNext }) {
  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  const img = images[activeIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      {/* Close button */}
      <button
        className="absolute top-6 right-6 p-2 text-ivory/70 hover:text-gold transition-colors z-10"
        onClick={onClose}
        aria-label="Close"
      >
        <X size={28} />
      </button>

      {/* Counter */}
      <p className="absolute top-6 left-1/2 -translate-x-1/2 font-body text-ivory/40 text-xs tracking-widest">
        {activeIndex + 1} / {images.length}
      </p>

      {/* Prev */}
      <button
        className="absolute left-4 md:left-8 p-3 text-ivory/70 hover:text-gold transition-colors"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous image"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Image */}
      <div
        className="max-w-4xl max-h-[80vh] mx-auto px-16 md:px-24"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={img.src}
          alt={img.alt}
          className="max-h-[75vh] max-w-full object-contain mx-auto shadow-2xl"
        />
        <p className="text-center font-body text-ivory/50 text-sm mt-4 tracking-widest uppercase">
          {img.alt} · {img.category}
        </p>
      </div>

      {/* Next */}
      <button
        className="absolute right-4 md:right-8 p-3 text-ivory/70 hover:text-gold transition-colors"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next image"
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}

/**
 * Gallery – Image grid with masonry-like layout and lightbox preview.
 */
export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length);
  const nextImage = () => setLightboxIndex((i) => (i + 1) % galleryImages.length);

  return (
    <section id="gallery" className="py-24 bg-ivory dark:bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">Visual Story</p>
          <h2 className="section-title">Our Gallery</h2>
          <div className="gold-divider" />
          <p className="font-body text-charcoal/60 dark:text-ivory/60 max-w-lg mx-auto mt-4">
            A glimpse into the flavours, ambiance, and craftsmanship that define Royal Taste.
          </p>
        </div>

        {/* Grid – varied sizes for visual interest */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, i) => {
            // Make first and fifth images span 2 cols for variety
            const isWide = i === 0 || i === 4;
            const isTall = i === 2 || i === 7;

            return (
              <div
                key={img.id}
                className={`group relative overflow-hidden cursor-pointer reveal ${
                  isWide ? "col-span-2" : ""
                } ${isTall ? "row-span-2" : ""}`}
                style={{ transitionDelay: `${i * 60}ms` }}
                onClick={() => openLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    isTall ? "h-full min-h-[400px]" : "h-52 md:h-64"
                  }`}
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 text-center">
                    <ZoomIn size={28} className="text-ivory mx-auto mb-2" />
                    <p className="font-body text-ivory/80 text-[10px] tracking-widest uppercase">{img.category}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center font-body text-charcoal/40 dark:text-ivory/30 text-xs tracking-widest uppercase mt-8 reveal">
          Click any image to view in full · Use arrow keys to navigate
        </p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}
