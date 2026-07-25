import { ShieldCheck, Info } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function HalalNoticeBanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="bg-zinc-900/90 border border-red-900/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl relative overflow-hidden">
        {/* Subtle red accent line */}
        <div className="absolute top-0 left-0 w-1.5 h-full bg-[#7A0000]" />

        <div className="flex items-start gap-3.5 pl-2">
          <div className="p-2.5 rounded-xl bg-red-950/80 text-red-500 shrink-0 mt-0.5 sm:mt-0 border border-red-800/80">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm font-extrabold text-white">
                Pork-Free & Lard-Free Dining Assurance
              </h4>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-red-600 text-white font-extrabold">
                100% Halal Ingredients
              </span>
            </div>
            <p className="text-xs text-zinc-300 mt-1 leading-relaxed max-w-3xl font-medium">
              {RESTAURANT_INFO.halalDisclaimer}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-xs font-semibold text-zinc-300 bg-zinc-950 px-3.5 py-2 rounded-xl border border-zinc-800 flex items-center gap-2 self-end sm:self-center">
          <Info className="w-3.5 h-3.5 text-red-500" />
          <span>Opening Phase Commitment</span>
        </div>
      </div>
    </div>
  );
}
