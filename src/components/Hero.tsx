import { motion } from 'motion/react';
import { Calendar, Flame, Utensils, MapPin, Sparkles, ChevronRight, Star } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-transparent pt-8 pb-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & CTA Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Tagline Pill with Deep Red Accent */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-800/90 text-white text-xs font-extrabold tracking-wide shadow-lg border border-red-500/80">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>An Exciting New Concept in Cyberjaya</span>
              <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
              <span className="text-zinc-100 font-semibold">Street Mall Cyberjaya</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-jp-serif leading-[1.15]">
                Savor Dual-Broth <br />
                <span className="text-white underline decoration-red-600 decoration-wavy underline-offset-8">
                  Steamboat & Yakiniku
                </span>{' '}
                Grill
              </h1>
              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-2xl pt-2 font-medium">
                Welcome to <strong className="text-white font-bold underline decoration-red-500">Nikuya Shomin (肉屋庶民)</strong>, Cyberjaya’s flagship Japanese-inspired all-you-can-eat dining destination. Enjoy simmered rich broths and sizzled premium Wagyu beef right inside cozy, private wooden booths.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-base px-8 py-4 rounded-xl shadow-xl hover:shadow-red-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border-2 border-red-500 cursor-pointer group"
              >
                <Calendar className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                <span>Book a Table Now</span>
                <ChevronRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#menu"
                className="flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-bold text-base px-6 py-4 rounded-xl border border-zinc-700 shadow-lg hover:border-red-500/50 transition-all"
              >
                <Utensils className="w-4 h-4 text-red-500" />
                <span>Explore Digital Menu</span>
              </a>
            </div>

            {/* Quick Badges Grid */}
            <div className="pt-6 border-t border-zinc-800 grid grid-cols-3 gap-4 text-left">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-sm">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>2-in-1 Combo</span>
                </div>
                <p className="text-xs text-zinc-400">Steamboat & Grill together</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-sm">
                  <Star className="w-4 h-4 text-red-500 fill-red-500" />
                  <span>Japanese Booths</span>
                </div>
                <p className="text-xs text-zinc-400">Private cozy dining</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-white font-bold text-sm">
                  <MapPin className="w-4 h-4 text-zinc-300" />
                  <span>Cyberjaya</span>
                </div>
                <p className="text-xs text-zinc-400">Street Mall Cyberjaya</p>
              </div>
            </div>
          </motion.div>

          {/* Right Showcase Card & Official Storefront Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Primary Visual Container */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-red-800 shadow-2xl bg-zinc-900 group">
              <img
                src="/nikuya-shomin-header.png"
                alt="Nikuya Shomin Storefront & Yakiniku Grill"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80";
                }}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/30 to-transparent" />

              {/* Floating Badge on Image */}
              <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1.5 rounded-full border border-red-600/60 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                <span className="font-bold">Official Storefront Showcase</span>
              </div>

              {/* Bottom Card Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-zinc-900/95 backdrop-blur-md border border-zinc-700 shadow-2xl space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-lg font-jp-serif flex items-center gap-2">
                      <span>A5 Wagyu & Sukiyaki</span>
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium">
                      Simmering dual broth pot with hot table grill
                    </p>
                  </div>
                  <span className="bg-red-600 text-white text-xs font-black px-3 py-1 rounded-lg">
                    From RM 49.90+
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-red-500 font-semibold pt-2 border-t border-zinc-800">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Free-flow Wagyu, Seafood, Appetizers & Dessert</span>
                </div>
              </div>
            </div>

            {/* Official Logo Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-zinc-950 p-3 rounded-2xl border-2 border-red-600 shadow-2xl hidden sm:flex items-center gap-3">
              <img src="/nikuya-shomin-logo.png" alt="Nikuya Shomin" className="w-12 h-12 object-contain" />
              <div>
                <span className="font-jp-serif font-black text-sm text-red-500 block">肉屋庶民</span>
                <span className="text-[10px] tracking-widest uppercase font-bold text-zinc-400 block">CYBERJAYA</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
