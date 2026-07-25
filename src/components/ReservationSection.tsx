import React, { useState } from 'react';
import { Calendar, Clock, Users, User, Mail, Phone, MessageSquare, Check, Sparkles, Armchair, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReservationForm, BookingConfirmation } from '../types';
import { TIME_SLOTS } from '../data/restaurantData';

interface ReservationSectionProps {
  initialTier?: string;
  onBookingConfirmed: (confirmation: BookingConfirmation) => void;
}

export function ReservationSection({ initialTier, onBookingConfirmed }: ReservationSectionProps) {
  // Get today's date in YYYY-MM-DD format
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<ReservationForm>({
    date: todayStr,
    timeSlot: '7:00 PM',
    partySize: 2,
    seatingPreference: 'booth',
    customerName: '',
    email: '',
    phone: '',
    specialRequests: initialTier ? `Interested in: ${initialTier}` : '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.customerName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!form.phone.trim()) {
      setErrorMessage('Please enter a valid phone number');
      return;
    }

    setIsSubmitting(true);

    // Simulate backend booking generation
    setTimeout(() => {
      setIsSubmitting(false);

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E6B325', '#7A0000', '#FFFFFF', '#FFD700'],
        });
      } catch (err) {
        // ignore confetti if blocked
      }

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const confirmation: BookingConfirmation = {
        bookingId: `NS-${new Date().getFullYear()}-${randomNum}`,
        details: form,
        confirmedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        tableAssigned:
          form.seatingPreference === 'booth'
            ? 'Japanese Oak Booth #B-' + Math.floor(1 + Math.random() * 12)
            : form.seatingPreference === 'window'
            ? 'Shaftsbury Courtyard Window Table #W-' + Math.floor(1 + Math.random() * 6)
            : 'Standard Table #T-' + Math.floor(1 + Math.random() * 8),
      };

      onBookingConfirmed(confirmation);
    }, 600);
  };

  return (
    <section id="reservation" className="py-16 lg:py-24 bg-transparent text-white relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Intro Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 text-xs font-extrabold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-white" />
              <span>Instant Online Reservation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight leading-tight">
              Reserve Your Table at Nikuya Shomin
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
              Experience Cyberjaya's premier Japanese steamboat and yakiniku grill. Secure your private wooden booth seating in advance for seamless dining.
            </p>

            {/* Quick Guarantees */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg">
                <div className="p-2.5 rounded-xl bg-red-600 text-white font-extrabold shrink-0 border border-red-500">
                  <Armchair className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-white">Japanese Booth Priority</h4>
                  <p className="text-[11px] text-zinc-400 font-medium">
                    Booth seating allocated automatically on a first-booked basis.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg">
                <div className="p-2.5 rounded-xl bg-red-700 text-white border border-red-500 font-bold shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-white">Instant Confirmation & Zero Deposit</h4>
                  <p className="text-[11px] text-zinc-400 font-medium">
                    Receive your booking reference immediately with zero deposit required for standard parties.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-900 border border-red-900/40 text-xs text-zinc-300 space-y-1">
              <span className="font-extrabold text-red-500 block">📞 Direct WhatsApp Line:</span>
              <p>For urgent parties of 12+ or special corporate bookings, call or WhatsApp us directly at <a href="https://wa.me/60123897120" target="_blank" rel="noreferrer" className="text-red-500 font-extrabold underline">+60 12-389 7120</a>.</p>
            </div>
          </div>

          {/* Right Reservation Form */}
          <div className="lg:col-span-7 bg-zinc-900 p-6 sm:p-10 rounded-3xl border border-zinc-800 shadow-2xl relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="border-b border-zinc-800 pb-4">
                <h3 className="text-2xl font-bold font-jp-serif text-white">
                  Table Reservation Form
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Please fill in your dining preferences below.
                </p>
              </div>

              {errorMessage && (
                <div className="bg-red-950/80 text-red-200 border border-red-800 p-3.5 rounded-xl text-xs font-semibold">
                  ⚠️ {errorMessage}
                </div>
              )}

              {/* Grid Step 1: Date & Time & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Date Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-red-500" />
                    <span>Date</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    min={todayStr}
                    value={form.date}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Time Slot Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-red-500" />
                    <span>Time Slot</span>
                  </label>
                  <select
                    name="timeSlot"
                    value={form.timeSlot}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Party Size */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-red-500" />
                    <span>Party Size</span>
                  </label>
                  <select
                    name="partySize"
                    value={form.partySize}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                    <option value="13">13+ Guests (Large Event)</option>
                  </select>
                </div>

              </div>

              {/* Seating Preference Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                  <Armchair className="w-3.5 h-3.5 text-red-500" />
                  <span>Seating Preference</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'booth', label: 'Japanese Booth', sub: 'Cozy & Private' },
                    { id: 'standard', label: 'Standard Table', sub: 'Flexible Layout' },
                    { id: 'window', label: 'Window View', sub: 'Courtyard View' },
                  ].map((pref) => (
                    <button
                      type="button"
                      key={pref.id}
                      onClick={() => setForm({ ...form, seatingPreference: pref.id as any })}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        form.seatingPreference === pref.id
                          ? 'bg-red-600 text-white border-red-500 shadow-md'
                          : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:bg-zinc-800'
                      }`}
                    >
                      <div className="text-xs font-bold">{pref.label}</div>
                      <div className="text-[10px] opacity-80">{pref.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Step 2: Customer Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-red-500" />
                    <span>Full Name *</span>
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    placeholder="e.g. Ahmad Farhan"
                    value={form.customerName}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white placeholder:text-zinc-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-red-500" />
                    <span>Phone Number (+60) *</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="012-345 6789"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-zinc-950 border border-zinc-700 text-white placeholder:text-zinc-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                    required
                  />
                </div>

              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-red-500" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 border border-zinc-700 text-white placeholder:text-zinc-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              {/* Special Requests */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-red-500" />
                  <span>Special Requests (Optional)</span>
                </label>
                <textarea
                  name="specialRequests"
                  rows={2}
                  placeholder="e.g. Birthday celebration, High chair needed, No beef for 1 guest..."
                  value={form.specialRequests}
                  onChange={handleChange}
                  className="w-full bg-zinc-950 border border-zinc-700 text-white placeholder:text-zinc-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-red-500 focus:outline-none resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold text-base rounded-2xl shadow-xl hover:shadow-red-600/25 hover:scale-[1.01] transition-all duration-200 border-2 border-red-500 cursor-pointer flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <span>Processing Reservation...</span>
                ) : (
                  <>
                    <span>Confirm Reservation</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <div className="text-center text-[11px] text-zinc-400 font-medium">
                🔒 Free cancellation up to 2 hours before your reserved slot.
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
