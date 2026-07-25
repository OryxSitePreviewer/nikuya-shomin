import { useState, useEffect } from 'react';

export function ScrollProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const calculateScrollProgress = () => {
      const currentScroll = window.scrollY;
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (totalScrollHeight > 0) {
        const progress = (currentScroll / totalScrollHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener('scroll', calculateScrollProgress, { passive: true });
    calculateScrollProgress(); // Initial calculation

    return () => window.removeEventListener('scroll', calculateScrollProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-zinc-950/40 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-red-950 via-red-800 to-red-600 border-r border-red-400/80 transition-all duration-75 ease-out shadow-[0_0_8px_rgba(153,27,27,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}
