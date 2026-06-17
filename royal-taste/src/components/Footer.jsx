import { MapPin, Phone, Mail } from "lucide-react";

// Inline SVG brand icons (lucide-react doesn't export these)
const FB = () => <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const IG = () => <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>;
const TW = () => <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
const YT = () => <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>;

const socialLinks = [
  { Icon: FB, href: "#", label: "Facebook" },
  { Icon: IG, href: "#", label: "Instagram" },
  { Icon: TW, href: "#", label: "Twitter / X" },
  { Icon: YT, href: "#", label: "YouTube" },
];

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#menu", label: "Our Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Reservations" },
  { href: "#contact", label: "Contact" },
];

const handleNavClick = (href) => {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/70">
      {/* Top CTA band */}
      <div className="border-t border-b border-gold/20 bg-burgundy/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display text-ivory text-xl">Ready for an Extraordinary Evening?</p>
            <p className="font-body text-ivory/50 text-sm mt-1">Join us for a dining experience unlike any other.</p>
          </div>
          <button onClick={() => handleNavClick("#booking")} className="btn-primary whitespace-nowrap">
            Reserve Your Table
          </button>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand column */}
        <div>
          <div className="mb-5">
            <p className="font-display text-gold text-2xl font-bold tracking-wider">Royal</p>
            <p className="font-body text-ivory/30 text-[9px] tracking-[0.5em] uppercase -mt-1">Taste Restaurant</p>
          </div>
          <p className="font-body text-ivory/50 text-sm leading-relaxed mb-6">
            Fine dining in the heart of New Delhi since 1996. Where every meal becomes a cherished memory.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                className="w-9 h-9 border border-ivory/10 flex items-center justify-center text-ivory/40 hover:border-gold hover:text-gold transition-all duration-200">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h5 className="font-body text-xs tracking-[0.4em] uppercase text-ivory mb-5">Quick Links</h5>
          <ul className="space-y-3">
            {quickLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                  className="font-body text-sm text-ivory/50 hover:text-gold transition-colors duration-200 flex items-center gap-2 group">
                  <span className="w-3 h-px bg-gold/0 group-hover:bg-gold/60 transition-all duration-300 group-hover:w-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Opening hours */}
        <div>
          <h5 className="font-body text-xs tracking-[0.4em] uppercase text-ivory mb-5">Opening Hours</h5>
          <div className="space-y-3 font-body text-sm">
            {[
              ["Monday – Friday", "12:00 PM – 11:00 PM"],
              ["Saturday", "11:00 AM – 11:30 PM"],
              ["Sunday", "11:00 AM – 10:00 PM"],
              ["Public Holidays", "12:00 PM – 10:00 PM"],
            ].map(([day, time]) => (
              <div key={day} className="flex flex-col gap-0.5">
                <span className="text-ivory/30 text-xs tracking-wider uppercase">{day}</span>
                <span className="text-ivory/60">{time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact info */}
        <div>
          <h5 className="font-body text-xs tracking-[0.4em] uppercase text-ivory mb-5">Contact</h5>
          <div className="space-y-4">
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="flex gap-3 text-ivory/50 hover:text-gold transition-colors">
              <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
              <span className="font-body text-sm leading-relaxed">14, Connaught Place,<br />New Delhi – 110001</span>
            </a>
            <a href="tel:+911123456789" className="flex gap-3 text-ivory/50 hover:text-gold transition-colors">
              <Phone size={15} className="flex-shrink-0 text-gold" />
              <span className="font-body text-sm">+91 11 2345 6789</span>
            </a>
            <a href="mailto:reservations@royaltaste.in" className="flex gap-3 text-ivory/50 hover:text-gold transition-colors">
              <Mail size={15} className="flex-shrink-0 text-gold" />
              <span className="font-body text-sm">reservations@royaltaste.in</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-ivory/25 text-center md:text-left">
            © {new Date().getFullYear()} Royal Taste Restaurant. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <a key={item} href="#" className="font-body text-xs text-ivory/25 hover:text-gold/60 transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
