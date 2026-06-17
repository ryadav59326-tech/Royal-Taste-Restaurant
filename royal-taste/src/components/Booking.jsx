import { useState } from "react";
import { Calendar, Clock, Users, User, Mail, Phone, CheckCircle } from "lucide-react";

const initialForm = {
  name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "",
};

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

/**
 * Validate form fields; returns object of error messages.
 */
function validate(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  else if (data.name.trim().length < 2) errors.name = "Name must be at least 2 characters";

  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email";

  if (!data.phone.trim()) errors.phone = "Phone number is required";
  else if (!/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, ""))) errors.phone = "Enter a valid 10-digit Indian mobile number";

  if (!data.date) errors.date = "Please select a date";
  else if (new Date(data.date) < new Date(new Date().toDateString())) errors.date = "Date cannot be in the past";

  if (!data.time) errors.time = "Please select a time slot";

  if (!data.guests) errors.guests = "Number of guests is required";

  return errors;
}

/**
 * Booking – Online table reservation form with validation and success state.
 */
export default function Booking() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputClass = (field) =>
    `w-full bg-transparent border ${
      errors[field] ? "border-red-400" : "border-charcoal/20 dark:border-ivory/20"
    } text-charcoal dark:text-ivory font-body text-sm px-4 py-3 focus:outline-none focus:border-gold dark:focus:border-gold transition-colors duration-200 placeholder:text-charcoal/30 dark:placeholder:text-ivory/30`;

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-24 bg-charcoal relative overflow-hidden">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=40')",
          backgroundSize: "cover", backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-charcoal/80" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12 reveal">
          <p className="font-body text-gold text-xs tracking-[0.5em] uppercase mb-3">Reserve Your Evening</p>
          <h2 className="font-display text-4xl md:text-5xl text-ivory leading-tight">
            Book a Table
          </h2>
          <div className="gold-divider" />
          <p className="font-body text-ivory/50 max-w-md mx-auto mt-4 text-sm leading-relaxed">
            For parties of 8 or more, please call us directly at{" "}
            <a href="tel:+911123456789" className="text-gold hover:underline">+91 11 2345 6789</a>.
          </p>
        </div>

        {submitted ? (
          /* Success state */
          <div className="text-center py-16 reveal">
            <CheckCircle size={64} className="text-gold mx-auto mb-6" />
            <h3 className="font-display text-3xl text-ivory mb-3">Reservation Confirmed!</h3>
            <p className="font-body text-ivory/60 mb-2">
              Thank you, <span className="text-gold">{form.name}</span>. We have received your reservation.
            </p>
            <p className="font-body text-ivory/50 text-sm mb-8">
              A confirmation email has been sent to <span className="text-gold">{form.email}</span>.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center bg-ivory/5 border border-ivory/10 px-8 py-6 mb-8">
              <div className="text-center sm:text-left sm:border-r sm:border-ivory/20 sm:pr-8">
                <p className="text-ivory/40 text-xs tracking-widest uppercase">Date</p>
                <p className="text-ivory font-display text-lg mt-1">{new Date(form.date).toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
              </div>
              <div className="text-center sm:px-8">
                <p className="text-ivory/40 text-xs tracking-widest uppercase">Time</p>
                <p className="text-ivory font-display text-lg mt-1">{form.time}</p>
              </div>
              <div className="text-center sm:text-right sm:border-l sm:border-ivory/20 sm:pl-8">
                <p className="text-ivory/40 text-xs tracking-widest uppercase">Guests</p>
                <p className="text-ivory font-display text-lg mt-1">{form.guests} {parseInt(form.guests) === 1 ? "Person" : "People"}</p>
              </div>
            </div>
            <button
              onClick={() => { setSubmitted(false); setForm(initialForm); }}
              className="btn-outline"
            >
              Make Another Reservation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="reveal">
            <div className="grid md:grid-cols-2 gap-5">

              {/* Name */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <User size={12} /> Full Name
                </label>
                <input
                  name="name" type="text" value={form.name} onChange={handleChange}
                  placeholder="Priya Sharma"
                  className={inputClass("name")}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <Mail size={12} /> Email Address
                </label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="priya@example.com"
                  className={inputClass("email")}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <Phone size={12} /> Phone Number
                </label>
                <input
                  name="phone" type="tel" value={form.phone} onChange={handleChange}
                  placeholder="98765 43210"
                  className={inputClass("phone")}
                />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Guests */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <Users size={12} /> Number of Guests
                </label>
                <select
                  name="guests" value={form.guests} onChange={handleChange}
                  className={inputClass("guests") + " cursor-pointer"}
                >
                  {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n} className="bg-charcoal">
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <Calendar size={12} /> Preferred Date
                </label>
                <input
                  name="date" type="date" value={form.date} onChange={handleChange}
                  min={today}
                  className={inputClass("date") + " cursor-pointer"}
                />
                {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
              </div>

              {/* Time */}
              <div>
                <label className="flex items-center gap-2 font-body text-ivory/50 text-xs tracking-widest uppercase mb-2">
                  <Clock size={12} /> Preferred Time
                </label>
                <select
                  name="time" value={form.time} onChange={handleChange}
                  className={inputClass("time") + " cursor-pointer"}
                >
                  <option value="" className="bg-charcoal">Select a time slot</option>
                  {timeSlots.map((t) => (
                    <option key={t} value={t} className="bg-charcoal">{t}</option>
                  ))}
                </select>
                {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
              </div>

              {/* Special requests */}
              <div className="md:col-span-2">
                <label className="font-body text-ivory/50 text-xs tracking-widest uppercase mb-2 block">
                  Special Requests (Optional)
                </label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={3} placeholder="Allergies, dietary requirements, special occasions, seating preferences…"
                  className={inputClass("message") + " resize-none"}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-8 text-center">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary px-14 py-4 text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
                    Confirming…
                  </>
                ) : (
                  "Confirm Reservation"
                )}
              </button>
              <p className="font-body text-ivory/30 text-xs mt-4">
                We will contact you within 30 minutes to confirm your booking.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
