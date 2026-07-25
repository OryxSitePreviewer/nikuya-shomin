import { motion, useScroll, useTransform } from 'motion/react';

export function ParallaxBackground() {
  const { scrollY } = useScroll();

  // Smooth Y-axis parallax movement and subtle scaling
  const y = useTransform(scrollY, [0, 4000], [0, -350]);
  const scale = useTransform(scrollY, [0, 4000], [1.08, 1.2]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        className="absolute -top-[15%] -bottom-[25%] -left-[5%] -right-[5%] bg-cover bg-center bg-no-repeat opacity-[0.35] will-change-transform"
        style={{
          backgroundImage: "url('/japanese-painting-background.jfif')",
          y,
          scale,
        }}
      />
    </div>
  );
}

