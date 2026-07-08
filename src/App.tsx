import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Timings from './components/Timings';
import GymSection from './components/GymSection';
import SalonSection from './components/SalonSection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import BookingModal from './components/BookingModal';
import { Heart, Instagram, Facebook, Phone, Sparkles, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, LOGO_IMAGE } from './data';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [initialService, setInitialService] = useState<'gym' | 'salon'>('gym');
  const [initialItemName, setInitialItemName] = useState<string | undefined>(undefined);

  const handleOpenBooking = (service?: 'gym' | 'salon', itemName?: string) => {
    setInitialService(service || 'gym');
    setInitialItemName(itemName);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans antialiased selection:bg-pink-150 selection:text-pink-900 overflow-x-hidden">
      
      {/* 1. Header (Sticky & Glass-blurred) */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* 2. Hero Section (Includes floating petals & gallery of uploaded interior pictures) */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* 3. Operational Hours (Pakistan timezone-aware badge & complete weekly timetable) */}
      <Timings />

      {/* 4. Ladies-Only GYM Memberships Section (Includes Interactive Treadmill calculator) */}
      <GymSection onOpenBooking={handleOpenBooking} />

      {/* 5. Hair Clinics & Nanoplasty Salon Treatments (Includes Hair Length estimator calculator) */}
      <SalonSection onOpenBooking={handleOpenBooking} />

      {/* 6. Authentic Reviews (100% faces-free grid display, verifying local member feedback) */}
      <ReviewsSection />

      {/* 7. Karachi Contact Info & Location coordinates (Includes quick inquiry WhatsApp widget) */}
      <ContactSection />

      {/* 8. Elegant Footer */}
      <footer className="bg-pink-950 text-white pt-16 pb-8 border-t border-pink-900/40 relative overflow-hidden" id="app-footer">
        {/* Soft background accents */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-pink-800/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-pink-900/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-pink-900">
            
            {/* Column 1: Brand & Policy */}
            <div className="md:col-span-2 space-y-4 text-left">
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-pink-900 bg-white flex-shrink-0 flex items-center justify-center p-0.5 shadow-md">
                  <img
                    src={LOGO_IMAGE}
                    alt="Oriental Fitness Gym & Salon Logo"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-sans text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                    Oriental <Heart className="w-5 h-5 fill-pink-500 text-pink-500 animate-pulse" />
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-pink-300 uppercase block font-semibold">
                    Ladies Gym & Salon
                  </span>
                </div>
              </div>
              <p className="text-pink-100/70 text-sm max-w-sm leading-relaxed">
                Oriental Fitness GYM and Salon is Gulberg's exclusive ladies-only physical health & beauty oasis. Providing a safe, hygienic, and extremely supportive sanctuary to work out, smooth your hair, and build a radiant glow.
              </p>
              <div className="flex items-center gap-2 text-pink-300 font-bold text-xs uppercase tracking-wider">
                🛡️ Strictly Ladies-Only Staff & Access
              </div>
            </div>

            {/* Column 2: Quick navigation */}
            <div className="space-y-3 text-left">
              <h4 className="font-sans font-bold text-sm uppercase tracking-widest text-pink-200">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#gym-section" className="text-pink-100/75 hover:text-white transition-colors">
                    Fitness Gym Packages
                  </a>
                </li>
                <li>
                  <a href="#salon-section" className="text-pink-100/75 hover:text-white transition-colors">
                    Nanoplasty & Hair Spa
                  </a>
                </li>
                <li>
                  <a href="#reviews-section" className="text-pink-100/75 hover:text-white transition-colors">
                    Member Reviews
                  </a>
                </li>
                <li>
                  <a href="#timings-section" className="text-pink-100/75 hover:text-white transition-colors">
                    Opening Timings
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Karachi Contact Info */}
            <div className="space-y-3 text-left">
              <h4 className="font-sans font-bold text-sm uppercase tracking-widest text-pink-200">
                Karachi Location
              </h4>
              <p className="text-pink-100/75 text-xs leading-relaxed">
                Plot R 354, Federal B Area Block 16 Gulberg Town, Karachi, Pakistan
              </p>
              <div className="pt-2 text-xs text-pink-200 font-mono font-bold">
                📱 {BUSINESS_INFO.contactDisplay}
              </div>
            </div>

          </div>

          {/* Social Icons & Copybar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-pink-100/50 text-[11px] text-center sm:text-left">
              © 2026 {BUSINESS_INFO.name}. All Rights Reserved. Designed exclusively for ladies' privacy & empowerment.
            </p>
            <div className="flex gap-4">
              <a
                href={BUSINESS_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-pink-900/50 flex items-center justify-center text-pink-200 hover:text-white hover:bg-pink-800 transition-colors"
                aria-label="Instagram Page"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-pink-900/50 flex items-center justify-center text-pink-200 hover:text-white hover:bg-pink-800 transition-colors"
                aria-label="Facebook Page"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* 9. Floating WhatsApp Shortcut Button */}
      <a
        href={BUSINESS_INFO.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-35 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group flex items-center gap-2"
        id="floating-whatsapp-btn"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-sm font-semibold whitespace-nowrap">
          Ladies Desk
        </span>
      </a>

      {/* 10. Booking Interactive Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialService={initialService}
        initialItemName={initialItemName}
      />

    </div>
  );
}
