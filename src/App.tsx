import { useState } from 'react';
import { motion } from 'motion/react';
import { Header } from './components/Header';
import { HalalNoticeBanner } from './components/HalalNoticeBanner';
import { Hero } from './components/Hero';
import { AycePackages } from './components/AycePackages';
import { DigitalMenu } from './components/DigitalMenu';
import { ProvenanceSection } from './components/ProvenanceSection';
import { ComboVisualizer } from './components/ComboVisualizer';
import { InteriorShowcase } from './components/InteriorShowcase';
import { InstagramFeed } from './components/InstagramFeed';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { GiftCardSection } from './components/GiftCardSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { FloatingBookButton } from './components/FloatingBookButton';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ParallaxBackground } from './components/ParallaxBackground';
import { BookingConfirmation } from './types';

export default function App() {
  const [bookingConfirmation, setBookingConfirmation] = useState<BookingConfirmation | null>(null);
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);

  const scrollToReservation = () => {
    const reservationEl = document.getElementById('reservation');
    if (reservationEl) {
      reservationEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTier = (tierName: string) => {
    setSelectedTier(tierName);
    scrollToReservation();
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 font-sans antialiased flex flex-col selection:bg-red-600 selection:text-white relative">
      {/* Page Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Parallax Japanese Painting Background */}
      <ParallaxBackground />

      {/* Navigation Header */}
      <Header onOpenBooking={scrollToReservation} />

      <main className="flex-grow">
        {/* Halal Notice Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <HalalNoticeBanner />
        </motion.div>

        {/* Hero Banner Section */}
        <Hero onOpenBooking={scrollToReservation} />

        {/* All-You-Can-Eat Buffet Tiers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <AycePackages onSelectTierForBooking={handleSelectTier} />
        </motion.div>

        {/* Interactive Dual Broth & Yakiniku Combo Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ComboVisualizer />
        </motion.div>

        {/* Interactive Digital Menu */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <DigitalMenu />
        </motion.div>

        {/* HALAL Ingredient Provenance & Origin Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ProvenanceSection />
        </motion.div>

        {/* Digital Gift Card & Voucher Generator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <GiftCardSection />
        </motion.div>

        {/* Interior Japanese Booth Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <InteriorShowcase />
        </motion.div>

        {/* Community Instagram Photo Feed */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <InstagramFeed />
        </motion.div>

        {/* Customer Google Reviews Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ReviewsCarousel />
        </motion.div>

        {/* Online Reservation Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ReservationSection
            initialTier={selectedTier}
            onBookingConfirmed={(confirmation) => setBookingConfirmation(confirmation)}
          />
        </motion.div>

        {/* Cyberjaya Location & Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <LocationSection />
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <FaqSection />
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Reservation Confirmation Receipt Modal */}
      <ReservationModal
        booking={bookingConfirmation}
        onClose={() => setBookingConfirmation(null)}
      />

      {/* Floating Persistent Book Now CTA */}
      <FloatingBookButton onOpenBooking={scrollToReservation} />
    </div>
  );
}
