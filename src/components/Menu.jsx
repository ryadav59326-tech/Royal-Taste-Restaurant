import { useState } from "react";
import { menuItems, menuCategories } from "../data/restaurantData";
import { ShoppingCart, Star } from "lucide-react";

/**
 * MenuCard – Individual food item card.
 */
function MenuCard({ item }) {
  return (
    <div className="group bg-ivory dark:bg-charcoal-light border border-charcoal/10 dark:border-ivory/10 hover:border-gold/40 dark:hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/10">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-52 object-cover group-hover:scale-108 transition-transform duration-700"
          style={{ transform: "scale(1)", transition: "transform 0.7s ease" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          loading="lazy"
        />
        {/* Badge */}
        {item.badge && (
          <span className="absolute top-3 left-3 bg-burgundy text-ivory text-[10px] font-body tracking-widest uppercase px-2.5 py-1">
            {item.badge}
          </span>
        )}
        {/* Category tag */}
        <span className="absolute top-3 right-3 bg-charcoal/70 text-ivory/80 text-[9px] font-body tracking-wider uppercase px-2 py-1 backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="font-display text-lg text-charcoal dark:text-ivory leading-tight">{item.name}</h4>
          <span className="font-display text-gold text-lg font-semibold whitespace-nowrap">
            ₹{item.price.toLocaleString("en-IN")}
          </span>
        </div>
        <p className="font-body text-charcoal/60 dark:text-ivory/55 text-sm leading-relaxed line-clamp-3">
          {item.description}
        </p>
      </div>
    </div>
  );
}

/**
 * Menu – Full menu section with category filter tabs.
 */
export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-cream dark:bg-charcoal-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">Culinary Offerings</p>
          <h2 className="section-title">Our Menu</h2>
          <div className="gold-divider" />
          <p className="font-body text-charcoal/60 dark:text-ivory/60 max-w-lg mx-auto mt-4 leading-relaxed">
            Dishes conceived with seasonal produce, traditional wisdom, and an eye for the unexpected.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-body text-xs tracking-widest uppercase px-6 py-2.5 border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-burgundy border-burgundy text-ivory"
                  : "border-charcoal/20 dark:border-ivory/20 text-charcoal dark:text-ivory/70 hover:border-gold hover:text-gold dark:hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="reveal"
              style={{ transitionDelay: `${(i % 8) * 80}ms` }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center font-body text-xs text-charcoal/40 dark:text-ivory/30 tracking-widest uppercase mt-10 reveal">
          All prices inclusive of taxes · Menu changes seasonally · Please inform us of allergies
        </p>
      </div>
    </section>
  );
}
