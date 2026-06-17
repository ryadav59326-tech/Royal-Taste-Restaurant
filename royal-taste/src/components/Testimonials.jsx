import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials } from "../data/restaurantData";

/**
 * StarRating – Renders filled gold stars.
 */
function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? "text-gold fill-gold" : "text-charcoal/20 dark:text-ivory/20"}
        />
      ))}
    </div>
  );
}

/**
 * Testimonials – Auto-playing slider with manual prev/next controls.
 */
export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length), []);

  // Auto-advance every 6 seconds
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section id="testimonials" className="py-24 bg-cream dark:bg-charcoal-light overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">What Our Guests Say</p>
          <h2 className="section-title">Testimonials</h2>
          <div className="gold-divider" />
        </div>

        {/* Slider */}
        <div
          className="relative reveal"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Quote mark */}
          <Quote size={64} className="text-gold/10 absolute -top-4 -left-2 dark:text-gold/5" />

          {/* Testimonial card */}
          <div className="relative overflow-hidden">
            <div
              className="testimonial-track flex"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="min-w-full px-4 md:px-12">
                  <div className="bg-ivory dark:bg-charcoal border border-charcoal/10 dark:border-ivory/10 p-8 md:p-12 relative">
                    {/* Stars */}
                    <div className="mb-6">
                      <StarRating count={t.rating} />
                    </div>

                    {/* Review text */}
                    <blockquote className="font-display text-xl md:text-2xl text-charcoal dark:text-ivory italic leading-relaxed mb-8">
                      "{t.text}"
                    </blockquote>

                    {/* Reviewer */}
                    <div className="flex items-center gap-4">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-gold/30"
                        loading="lazy"
                      />
                      <div>
                        <p className="font-display text-charcoal dark:text-ivory text-lg">{t.name}</p>
                        <p className="font-body text-gold text-xs tracking-widest uppercase">{t.role}</p>
                      </div>
                    </div>

                    {/* Gold accent line */}
                    <div className="absolute bottom-0 left-0 w-1/3 h-0.5 bg-gold" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`transition-all duration-300 ${
                    i === current
                      ? "w-8 h-1.5 bg-gold"
                      : "w-1.5 h-1.5 bg-charcoal/20 dark:bg-ivory/20 hover:bg-gold/50 rounded-full"
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="p-3 border border-charcoal/20 dark:border-ivory/20 text-charcoal dark:text-ivory hover:border-gold hover:text-gold transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="p-3 border border-charcoal/20 dark:border-ivory/20 text-charcoal dark:text-ivory hover:border-gold hover:text-gold transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
