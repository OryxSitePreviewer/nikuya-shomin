import { Sparkles, Shield, Users, Armchair, Flame } from 'lucide-react';

export function InteriorShowcase() {
  return (
    <section id="experience" className="py-16 lg:py-24 bg-transparent relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 text-xs font-extrabold uppercase tracking-wider">
            <Armchair className="w-3.5 h-3.5 text-white" />
            <span>Booth Comfort & Ambiance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight">
            Designed For Intimate Japanese Dining
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
            Our interior blends natural oak wood elements, warm rice-paper lantern lighting, and semi-private booth seating for a comfortable, smoke-free dining experience.
          </p>
        </div>

        {/* Interior Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Japanese Booths (Using Official Picture Asset) */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl hover:border-red-600/50 transition-all space-y-4">
            <div className="relative h-56 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src="/nikuya-shomin-picture.png"
                alt="Japanese Wooden Booth Seating & Dining Atmosphere"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute top-3 left-3 bg-zinc-950/90 text-white text-[10px] font-extrabold px-3 py-1 rounded-md border border-red-600/60 backdrop-blur-md">
                Official Interior Sneak Peek
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg font-jp-serif">
                Cosy Wooden Booth Seating
              </h3>
              <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed font-medium">
                Enjoy high-backed oak wooden partitions that provide privacy for family gatherings, couples, and corporate celebrations without noise distraction.
              </p>
            </div>
          </div>

          {/* Card 2: Smokeless Dual Tables */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl hover:border-red-600/50 transition-all space-y-4">
            <div className="relative h-56 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Smokeless Tabletop Grill"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-zinc-950/90 text-white text-[10px] font-extrabold px-3 py-1 rounded-md border border-red-600/60 backdrop-blur-md">
                Smokeless Exhaust System
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg font-jp-serif">
                Smokeless Tabletop Ventilation
              </h3>
              <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed font-medium">
                Our custom downdraft exhaust technology sucks away smoke instantly from the grill, keeping your clothes fresh and odor-free throughout dinner.
              </p>
            </div>
          </div>

          {/* Card 3: Free-flow Bar */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl hover:border-red-600/50 transition-all space-y-4">
            <div className="relative h-56 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                alt="Fresh Dipping Sauce & Salad Counter"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-zinc-950/90 text-white text-[10px] font-extrabold px-3 py-1 rounded-md border border-red-600/60 backdrop-blur-md">
                DIY Sauce Bar
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-white text-lg font-jp-serif">
                Unlimited Sauce & Veggie Bar
              </h3>
              <p className="text-xs text-zinc-300 mt-1.5 leading-relaxed font-medium">
                Customize your dipping condiments with fresh sesame Goma, Japanese tare, grated daikon, minced garlic, homemade chili paste, and fresh mushrooms.
              </p>
            </div>
          </div>

        </div>

        {/* Feature Pills Banner with Deep Red Background */}
        <div className="mt-12 bg-red-700 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-red-500 shadow-2xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-extrabold font-jp-serif text-lg text-white">
              Planning a Group Gathering or Birthday in Cyberjaya?
            </h4>
            <p className="text-xs text-zinc-100 font-medium">
              We accommodate parties up to 20 guests with combined booth seating. Reserve early to lock in your preferred time slot!
            </p>
          </div>
          <a
            href="#reservation"
            className="shrink-0 bg-white hover:bg-zinc-200 text-black font-extrabold text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg border border-white"
          >
            Book Group Table
          </a>
        </div>

      </div>
    </section>
  );
}
