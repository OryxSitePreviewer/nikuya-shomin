import { Instagram, Facebook, ArrowUp, ShieldCheck, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950/85 backdrop-blur-md text-zinc-300 pt-16 pb-12 border-t-4 border-red-700 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/nikuya-shomin-logo.png"
                alt="Nikuya Shomin Logo"
                className="h-12 w-auto bg-zinc-900 p-1.5 rounded-xl border border-zinc-800 object-contain shadow-md"
              />
              <div>
                <h3 className="font-extrabold text-white text-lg font-jp-serif tracking-tight">
                  NIKUYA SHOMIN
                </h3>
                <span className="text-[10px] text-red-500 font-extrabold tracking-wider uppercase block">
                  Steamboat & Yakiniku Grill • Cyberjaya
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm font-medium">
              An exciting Japanese-inspired all-you-can-eat steamboat dual broth & tabletop yakiniku grill restaurant in Street Mall, Cyberjaya.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white text-zinc-300 flex items-center justify-center transition-all border border-zinc-800 shadow-md"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Custom Threads Icon / Badge */}
              <a
                href={RESTAURANT_INFO.socials.threads}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white text-zinc-300 flex items-center justify-center transition-all border border-zinc-800 font-extrabold text-xs shadow-md"
                aria-label="Threads"
              >
                @
              </a>

              <a
                href={RESTAURANT_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-zinc-900 hover:bg-red-600 hover:text-white text-zinc-300 flex items-center justify-center transition-all border border-zinc-800 shadow-md"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <span className="text-xs text-red-500 font-bold ml-2">@nikuyashomin</span>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-black font-mono text-red-500 uppercase tracking-wider">
              Location & Hours
            </h4>
            <ul className="space-y-2 text-xs text-zinc-300 font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-500 shrink-0" />
                <span>{RESTAURANT_INFO.operatingHours}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>{RESTAURANT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <span>{RESTAURANT_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black font-mono text-red-500 uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-zinc-300 font-medium">
              <li><a href="#menu" className="hover:text-red-500 transition-colors">Digital Menu</a></li>
              <li><a href="#packages" className="hover:text-red-500 transition-colors">AYCE Buffet Tiers</a></li>
              <li><a href="#provenance" className="hover:text-red-500 transition-colors">Halal Ingredient Provenance</a></li>
              <li><a href="#visualizer" className="hover:text-red-500 transition-colors">Table Customizer</a></li>
              <li><a href="#experience" className="hover:text-red-500 transition-colors">Japanese Booth Vibe</a></li>
              <li><a href="#reservation" className="hover:text-red-500 transition-colors">Book a Table</a></li>
              <li><a href="#location" className="hover:text-red-500 transition-colors">Location & Parking</a></li>
            </ul>
          </div>

        </div>

        {/* Mandatory Halal Disclaimer Footer Banner */}
        <div className="bg-zinc-900 p-4 sm:p-5 rounded-2xl border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-xl">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-zinc-200 leading-relaxed font-medium">
              <strong className="text-white">Official Notice:</strong> {RESTAURANT_INFO.halalDisclaimer}
            </p>
          </div>
          <span className="shrink-0 text-[11px] text-white font-black bg-red-700 px-3 py-1 rounded-lg border border-red-500 shadow-sm">
            JAKIM Certification Process
          </span>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-medium">
          <p>© {new Date().getFullYear()} Nikuya Shomin Steamboat & Grill. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-300 hover:text-red-500 transition-colors cursor-pointer font-bold"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
