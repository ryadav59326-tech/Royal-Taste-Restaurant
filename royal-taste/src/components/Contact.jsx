import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    Icon: MapPin, label: "Address",
    value: "14, Connaught Place, New Delhi – 110001, India",
    href: "https://maps.google.com/?q=Connaught+Place+New+Delhi",
  },
  {
    Icon: Phone, label: "Phone",
    value: "+91 11 2345 6789",
    href: "tel:+911123456789",
  },
  {
    Icon: Mail, label: "Email",
    value: "reservations@royaltaste.in",
    href: "mailto:reservations@royaltaste.in",
  },
  {
    Icon: Clock, label: "Hours",
    value: "Lunch: 12:00 – 3:00 PM  |  Dinner: 7:00 – 11:00 PM",
    href: null,
  },
];

/**
 * Contact – Contact form, info cards, and embedded Google Maps iframe.
 */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Valid email required";
    if (!form.message.trim()) errs.message = "Message cannot be empty";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  };

  const inputClass = (field) =>
    `w-full bg-transparent border ${
      errors[field] ? "border-red-400" : "border-charcoal/20 dark:border-ivory/20"
    } text-charcoal dark:text-ivory font-body text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder:text-charcoal/30 dark:placeholder:text-ivory/30`;

  return (
    <section id="contact" className="py-24 bg-ivory dark:bg-charcoal overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">Get in Touch</p>
          <h2 className="section-title">Contact Us</h2>
          <div className="gold-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left – Contact info + map */}
          <div className="reveal-left">
            <h3 className="font-display text-2xl text-charcoal dark:text-ivory mb-8">
              We'd love to hear from you
            </h3>

            {/* Info cards */}
            <div className="space-y-5 mb-10">
              {contactInfo.map(({ Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 group">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                    <Icon size={16} className="text-gold group-hover:text-charcoal transition-colors" />
                  </div>
                  <div>
                    <p className="font-body text-xs text-charcoal/40 dark:text-ivory/40 tracking-widest uppercase mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="font-body text-charcoal dark:text-ivory/80 text-sm hover:text-gold dark:hover:text-gold transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-charcoal dark:text-ivory/80 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed */}
            <div className="relative h-64 border border-charcoal/10 dark:border-ivory/10 overflow-hidden">
              <iframe
                title="Royal Taste Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.888!2d77.2167!3d28.6327!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd3730a58a57%3A0xb8a8f02caf2d3a71!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(30%) contrast(1.1)" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right – Contact form */}
          <div className="reveal-right">
            <h3 className="font-display text-2xl text-charcoal dark:text-ivory mb-8">
              Send us a message
            </h3>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle size={56} className="text-gold mb-5" />
                <h4 className="font-display text-2xl text-charcoal dark:text-ivory mb-2">Message Sent!</h4>
                <p className="font-body text-charcoal/60 dark:text-ivory/60">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="btn-outline mt-6"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-charcoal/50 dark:text-ivory/50 mb-2 block">Name</label>
                    <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass("name")} />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest uppercase text-charcoal/50 dark:text-ivory/50 mb-2 block">Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass("email")} />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-charcoal/50 dark:text-ivory/50 mb-2 block">Subject (Optional)</label>
                  <input name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="How can we help?" className={inputClass("subject")} />
                </div>

                <div>
                  <label className="font-body text-xs tracking-widest uppercase text-charcoal/50 dark:text-ivory/50 mb-2 block">Message</label>
                  <textarea
                    name="message" rows={5} value={form.message} onChange={handleChange}
                    placeholder="Tell us about your enquiry, feedback, or special requirements…"
                    className={inputClass("message") + " resize-none"}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
