import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Hero – Full-bleed parallax hero with animated typography and CTA buttons.
 */
export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", handleScroll); };
  }, []);

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&q=80')`,
          transform: `scale(1.1) translateY(${scrollY * 0.3}px)`,
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-transparent to-charcoal/40" />

      {/* Decorative corner lines */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-gold/40" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-gold/40" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-gold/40" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-gold/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p
          className={`font-body text-gold text-xs tracking-[0.6em] uppercase mb-6 transition-all duration-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Est. 1996 · New Delhi
        </p>

        {/* Main headline */}
        <h1
          className={`font-display text-5xl md:text-7xl lg:text-8xl text-ivory leading-tight text-shadow transition-all duration-700 delay-100 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Where Flavour
          <br />
          <span className="text-gold italic">Becomes Art</span>
        </h1>

        {/* Divider */}
        <div
          className={`gold-divider transition-all duration-700 delay-200 ${
            loaded ? "opacity-100 scale-100" : "opacity-0 scale-0"
          }`}
        />

        {/* Tagline */}
        <p
          className={`font-body text-ivory/75 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10 transition-all duration-700 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          A culinary journey through time-honoured recipes and modern imagination,
          served in an ambiance crafted for the extraordinary.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <button onClick={() => handleScroll("booking")} className="btn-primary px-10 py-4 text-sm w-full sm:w-auto">
            Reserve a Table
          </button>
          <button onClick={() => handleScroll("menu")} className="btn-outline px-10 py-4 text-sm w-full sm:w-auto">
            Explore Menu
          </button>
        </div>

        {/* Quick stats */}
        <div
          className={`mt-16 grid grid-cols-3 gap-8 max-w-sm mx-auto transition-all duration-700 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {[["28+", "Years"], ["50K+", "Guests"], ["12", "Awards"]].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="font-display text-gold text-2xl font-bold">{num}</p>
              <p className="font-body text-ivory/50 text-xs tracking-widest uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <p className="font-body text-ivory/40 text-[10px] tracking-[0.4em] uppercase">Scroll</p>
        <ChevronDown size={16} className="text-gold/60" />
      </div>
    </section>
  );
}
