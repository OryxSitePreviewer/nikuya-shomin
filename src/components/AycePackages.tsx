import { useState } from 'react';
import { AYCE_TIERS } from '../data/restaurantData';
import { AyceTier } from '../types';
import { Check, Clock, Sparkles, UtensilsCrossed, Trophy } from 'lucide-react';

interface AycePackagesProps {
  onSelectTierForBooking: (tierName: string) => void;
}

export function AycePackages({ onSelectTierForBooking }: AycePackagesProps) {
  return (
    <section id="packages" className="py-16 lg:py-24 bg-transparent text-zinc-100 relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-700 text-white border border-red-500 font-extrabold text-xs uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-white" />
            <span>All-You-Can-Eat Tiers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-jp-serif tracking-tight">
            Choose Your Buffet Experience
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
            Every dining package includes free-flow dual broth steamboat, tabletop yakiniku grill, DIY dipping sauces, fresh vegetable bar, and free-flow drinks & soft serve.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {AYCE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-900/30 ${
                tier.isPopular
                  ? 'bg-zinc-900 text-white shadow-2xl border-2 border-red-600 lg:-translate-y-2 hover:border-red-500'
                  : 'bg-zinc-900/60 text-zinc-100 border border-zinc-800 hover:border-red-600/80 hover:bg-zinc-900/80 shadow-xl'
              }`}
            >
              {/* Badge if Popular */}
              {tier.badge && (
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black tracking-wider uppercase shadow-xl flex items-center gap-1.5 ${
                    tier.isPopular
                      ? 'bg-red-600 text-white border border-red-500'
                      : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-current" />
                  <span>{tier.badge}</span>
                </div>
              )}

              {/* Top Details */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="font-jp-serif text-xs font-bold text-red-500">
                      {tier.japaneseName}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                        tier.isPopular
                          ? 'bg-red-950 text-red-400 border border-red-800'
                          : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 text-red-500" />
                      <span>{tier.timeLimitMinutes} Mins AYCE</span>
                    </span>
                  </div>
                  <h3 className="text-2xl font-extrabold font-jp-serif text-white mt-1">
                    {tier.name}
                  </h3>
                </div>

                {/* Price Display */}
                <div className="py-3 border-y border-zinc-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-medium text-zinc-400">RM</span>
                    <span className="text-4xl font-extrabold tracking-tight text-red-500">
                      {tier.priceAdult.toFixed(2)}
                    </span>
                    <span className="text-xs text-zinc-400 font-medium">/ adult</span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-1 font-medium">
                    Child (110–135cm): <strong className="text-zinc-200">RM {tier.priceChild.toFixed(2)}</strong> • Below 110cm: <strong className="text-red-500">FREE</strong>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                  {tier.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2.5 pt-2">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <span
                        className="p-1 rounded-full shrink-0 mt-0.5 bg-red-600 text-white font-bold"
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-zinc-200 font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={() => onSelectTierForBooking(tier.name)}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                    tier.isPopular
                      ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-600/30 border border-red-500'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
                  }`}
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Reserve {tier.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Extra Note */}
        <div className="mt-10 text-center text-xs text-zinc-400 font-medium bg-zinc-900/80 p-4 rounded-xl border border-zinc-800 max-w-2xl mx-auto">
          💡 <strong className="text-zinc-200">Buffet Policy Note:</strong> Prices subject to SST and Service Charge. To minimize food waste, leftover meats & cooked items exceeding 100g may be charged at RM 10 per 100g.
        </div>

      </div>
    </section>
  );
}
