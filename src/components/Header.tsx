import { useState, useEffect } from 'react';
import { Utensils, Calendar, MapPin, Menu as MenuIcon, X, Flame, Clock, Globe } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { AmbientSoundToggle } from './AmbientSoundToggle';

interface HeaderProps {
  onOpenBooking: () => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'JA'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = lang === 'EN' ? [
    { name: 'Menu', href: '#menu' },
    { name: 'Buffet Tiers', href: '#packages' },
    { name: 'Provenance', href: '#provenance' },
    { name: 'Custom Combo', href: '#visualizer' },
    { name: 'Gift Cards', href: '#gift-cards' },
    { name: 'Booth Experience', href: '#experience' },
    { name: 'Community', href: '#community' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Location', href: '#location' },
    { name: 'FAQ', href: '#faq' },
  ] : [
    { name: 'メニュー', href: '#menu' },
    { name: '食べ放題', href: '#packages' },
    { name: 'ハラール', href: '#provenance' },
    { name: 'コンボ', href: '#visualizer' },
    { name: 'ギフト', href: '#gift-cards' },
    { name: '個室体験', href: '#experience' },
    { name: '写真', href: '#community' },
    { name: 'レビュー', href: '#reviews' },
    { name: 'アクセス', href: '#location' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* Top Signboard Tri-Color Stripe Motif */}
      <div className="h-1.5 w-full signboard-stripe z-50 relative" />

      {/* Top Banner Notice - Operating Hours & Location */}
      <div className="bg-black text-zinc-100 text-xs py-2 px-4 border-b border-zinc-800 flex justify-between items-center z-50 relative shadow-inner">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            <span>
              {lang === 'EN'
                ? 'Grand Opening in Cyberjaya • Street Mall Cyberjaya'
                : 'サイバージャヤにグランドオープン • ストリートモール・サイバージャヤ'}
            </span>
          </div>
          <div className="flex items-center gap-4 text-zinc-200">
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-red-500" />{' '}
              {lang === 'EN' ? '11:30 AM – 11:00 PM Daily' : '毎日 11:30 ～ 23:00'}
            </span>
            <span className="hidden md:flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-red-500" /> Cyberjaya, MY
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-zinc-950/95 backdrop-blur-md shadow-xl border-b border-zinc-800'
            : 'bg-zinc-950 border-b border-zinc-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="relative overflow-hidden rounded-xl bg-zinc-900 p-1 border-2 border-red-600 shadow-lg group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img
                src="/nikuya-shomin-logo.png"
                alt="Nikuya Shomin Logo"
                className="w-10 h-10 object-contain"
                onError={(e) => {
                  // Fallback to Kanji if logo fails
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg sm:text-xl tracking-tight text-white font-jp-serif group-hover:text-red-500 transition-colors whitespace-nowrap">
                  NIKUYA SHOMIN
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-red-700 text-white font-bold border border-red-500 hidden sm:inline-block shrink-0">
                  肉屋庶民
                </span>
              </div>
              <span className="text-[10px] sm:text-[11px] tracking-wider text-zinc-400 font-medium whitespace-nowrap">
                {lang === 'EN' ? 'STEAMBOAT & YAKINIKU GRILL • CYBERJAYA' : '火鍋＆焼肉食べ放題 • サイバージャヤ'}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 whitespace-nowrap">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-zinc-300 hover:text-red-500 font-semibold text-xs 2xl:text-sm transition-colors py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Language Switcher Toggle */}
            <button
              onClick={() => setLang(lang === 'EN' ? 'JA' : 'EN')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 text-xs font-bold transition-all cursor-pointer shadow-sm shrink-0"
              title={lang === 'EN' ? 'Switch language to Japanese (日本語)' : 'Switch language to English'}
            >
              <Globe className="w-3.5 h-3.5 text-red-500" />
              <span className={lang === 'EN' ? 'text-white font-extrabold' : 'text-zinc-400 font-normal'}>EN</span>
              <span className="text-zinc-600 font-light">/</span>
              <span className={lang === 'JA' ? 'text-amber-400 font-extrabold' : 'text-zinc-400 font-normal'}>JA</span>
            </button>

            {/* Japanese Koto Ambient Music Toggle */}
            <AmbientSoundToggle />

            <button
              onClick={onOpenBooking}
              className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg hover:shadow-red-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all border border-red-500 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>{lang === 'EN' ? 'Book a Table' : '席を予約'}</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-zinc-200 hover:bg-zinc-800 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-red-500" /> : <MenuIcon className="w-6 h-6 text-zinc-100" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-zinc-950 border-b border-zinc-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 pb-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-zinc-200 font-semibold text-sm bg-zinc-900 hover:bg-red-900/60 hover:text-white transition-colors border border-zinc-800"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg border border-red-500"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>{lang === 'EN' ? 'Book a Table Now' : '今すぐテーブル予約'}</span>
            </button>

            <div className="pt-2 text-center text-xs text-zinc-400 font-medium">
              Street Mall Cyberjaya • +60 12-389 7120
            </div>
          </div>
        )}
      </header>
    </>
  );
}
