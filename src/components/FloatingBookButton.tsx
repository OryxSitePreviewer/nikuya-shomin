import { useState, useEffect } from 'react';
import { Calendar, Utensils } from 'lucide-react';

interface FloatingBookButtonProps {
  onOpenBooking: () => void;
}

export function FloatingBookButton({ onOpenBooking }: FloatingBookButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating button after scrolling down 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 animate-fade-in">
      <button
        onClick={onOpenBooking}
        className="group relative flex items-center gap-2.5 bg-gradient-to-r from-red-900 via-red-800 to-red-700 hover:from-red-800 hover:to-red-600 text-white font-extrabold text-sm sm:text-base px-5 py-3.5 rounded-full shadow-2xl shadow-red-950/80 border-2 border-red-500/60 hover:border-red-400 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden"
        aria-label="Book a table now"
      >
        {/* Glow & Shine background effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
        {/* Animated Pulse Ring */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>

        <Calendar className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
        <span className="tracking-wide uppercase text-xs sm:text-sm font-bold">Book Now</span>
        <Utensils className="w-4 h-4 text-red-200 opacity-80 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
}
