import { chefs, achievements } from "../data/restaurantData";
import { Award, Star, Users, Clock } from "lucide-react";

const achievementIcons = [Clock, Star, Award, Star];

/**
 * About – Restaurant story, achievement stats, and chef cards.
 */
export default function About() {
  return (
    <section id="about" className="py-24 bg-ivory dark:bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">Our Story</p>
          <h2 className="section-title">A Legacy of Excellence</h2>
          <div className="gold-divider" />
          <p className="font-body text-charcoal/60 dark:text-ivory/60 max-w-2xl mx-auto mt-4 leading-relaxed">
            Since 1996, Royal Taste has been synonymous with culinary artistry in New Delhi.
            Founded on the belief that every meal is a story, we have spent nearly three decades
            perfecting the theatre of fine dining.
          </p>
        </div>

        {/* Story & Image */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image collage */}
          <div className="relative reveal-left">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=700&q=80"
                alt="Royal Taste interior"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 z-20 border-4 border-ivory dark:border-charcoal">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80"
                alt="Chef at work"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Gold accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gold/10 border border-gold/30 -z-0" />
          </div>

          {/* Story text */}
          <div className="reveal-right">
            <p className="font-body text-gold text-xs tracking-[0.4em] uppercase mb-4">Est. 1996</p>
            <h3 className="font-display text-3xl md:text-4xl text-charcoal dark:text-ivory mb-6 leading-tight">
              Born from Passion,<br />
              <span className="italic text-gold">Crafted with Purpose</span>
            </h3>
            <div className="space-y-4 font-body text-charcoal/70 dark:text-ivory/60 leading-relaxed">
              <p>
                What began as a single dining room with twelve tables and an obsessive belief in
                the alchemy of great ingredients has grown into New Delhi's most celebrated
                fine dining institution — yet the spirit has never changed.
              </p>
              <p>
                Our kitchen has always drawn from two wells: the deep traditions of Mughal and
                regional Indian cookery, and the rigorous techniques of continental cuisine.
                The result is a menu that feels simultaneously timeless and entirely of the moment.
              </p>
              <p>
                Every element — the heirloom spices sourced from family farms in Kerala, the
                hand-thrown ceramics, the wine pairings curated by our master sommelier —
                is chosen with the same ferocious attention to detail that earned us our first
                culinary award in 2003.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary"
              >
                View Our Menu
              </button>
              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-outline"
              >
                Make a Reservation
              </button>
            </div>
          </div>
        </div>

        {/* Achievement stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24 reveal">
          {achievements.map((a, i) => {
            const Icon = achievementIcons[i];
            return (
              <div
                key={a.label}
                className="text-center p-8 border border-charcoal/10 dark:border-ivory/10 hover:border-gold/40 dark:hover:border-gold/40 transition-all duration-300 group"
              >
                <Icon size={24} className="text-gold mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-display text-4xl text-charcoal dark:text-ivory font-bold mb-1">{a.number}</p>
                <p className="font-body text-xs text-charcoal/50 dark:text-ivory/50 tracking-widest uppercase">{a.label}</p>
              </div>
            );
          })}
        </div>

        {/* Chef cards */}
        <div className="text-center mb-12 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">The People Behind the Magic</p>
          <h2 className="section-title">Meet Our Chefs</h2>
          <div className="gold-divider" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {chefs.map((chef, i) => (
            <div
              key={chef.id}
              className={`group reveal ${i === 1 ? "" : ""}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative overflow-hidden mb-5">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Specialty badge */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/90 to-transparent py-4 px-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="font-body text-gold text-xs tracking-widest uppercase">{chef.specialty}</p>
                </div>
              </div>
              <h4 className="font-display text-xl text-charcoal dark:text-ivory">{chef.name}</h4>
              <p className="font-body text-gold text-xs tracking-widest uppercase mt-1">{chef.role}</p>
              <p className="font-body text-charcoal/50 dark:text-ivory/50 text-sm mt-1">{chef.experience} experience</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
