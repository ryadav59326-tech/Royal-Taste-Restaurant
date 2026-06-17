import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

/**
 * Navbar – Sticky top navigation with dark mode toggle and mobile hamburger menu.
 */
export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll for background and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/95 dark:bg-charcoal/95 backdrop-blur-md shadow-md shadow-charcoal/10"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
          className="flex flex-col leading-none group"
        >
          <span className="font-display text-gold text-2xl font-bold tracking-wider group-hover:tracking-widest transition-all duration-300">
            Royal
          </span>
          <span className="font-body text-charcoal dark:text-ivory/60 text-[9px] tracking-[0.5em] uppercase -mt-1">
            Taste Restaurant
          </span>
        </a>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`nav-link ${activeSection === link.href.slice(1) ? "text-gold after:w-full" : ""}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-charcoal dark:text-ivory/70 hover:text-gold dark:hover:text-gold hover:bg-charcoal/5 dark:hover:bg-ivory/5 transition-all"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Book table CTA (desktop) */}
          <a
            href="#booking"
            onClick={(e) => { e.preventDefault(); handleNavClick("#booking"); }}
            className="hidden lg:block btn-primary text-xs py-2.5"
          >
            Book a Table
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 text-charcoal dark:text-ivory/70 hover:text-gold transition-colors"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-ivory dark:bg-charcoal-light border-t border-charcoal/10 dark:border-ivory/10 transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`nav-link block ${activeSection === link.href.slice(1) ? "text-gold" : ""}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2 border-t border-charcoal/10 dark:border-ivory/10">
            <a
              href="#booking"
              onClick={(e) => { e.preventDefault(); handleNavClick("#booking"); setIsOpen(false); }}
              className="btn-primary block text-center"
            >
              Book a Table
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
