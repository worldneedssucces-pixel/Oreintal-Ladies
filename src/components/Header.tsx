import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, Phone, Sparkles, Clock, Globe } from 'lucide-react';
import { BUSINESS_INFO, LOGO_IMAGE } from '../data';
import { getKarachiTimeStatus, KarachiTimeStatus } from '../utils';

interface HeaderProps {
  onOpenBooking: (service?: 'gym' | 'salon', itemName?: string) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [timeStatus, setTimeStatus] = useState<KarachiTimeStatus | null>(null);

  // Scroll Listener & Real-time clock update
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    setTimeStatus(getKarachiTimeStatus());
    const timer = setInterval(() => {
      setTimeStatus(getKarachiTimeStatus());
    }, 30000); // Update every 30s

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  const navItems = [
    { label: 'Gym Fitness', href: '#gym-section' },
    { label: 'Beauty Salon', href: '#salon-section' },
    { label: 'Guest Reviews', href: '#reviews-section' },
    { label: 'Timings & Location', href: '#timings-section' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md border-b border-pink-100/50 py-3'
          : 'bg-gradient-to-b from-pink-50/50 to-transparent py-5'
      }`}
      id="app-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group" id="brand-logo-link">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-pink-200 bg-white flex-shrink-0 transition-transform duration-300 group-hover:scale-105 flex items-center justify-center p-0.5 shadow-sm">
              <img
                src={LOGO_IMAGE}
                alt="Oriental Fitness Gym & Salon Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback if logo fails
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              {/* Floral background overlay if logo fails to load */}
              <div className="absolute inset-0 flex items-center justify-center bg-pink-50 text-pink-500 -z-10">
                <Sparkles className="w-5 h-5 text-pink-300" />
              </div>
            </div>
            <div>
              <span className="font-sans text-lg md:text-xl font-bold tracking-tight text-gray-800 flex items-center gap-1.5">
                Oriental <Heart className="w-4 h-4 fill-pink-500 text-pink-500 animate-pulse" />
              </span>
              <span className="text-[10px] font-mono tracking-widest text-pink-500 uppercase block font-semibold">
                Ladies Gym & Salon
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-600 hover:text-pink-600 font-medium text-sm transition-colors duration-200 relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Timing Status Badge + Actions */}
          <div className="hidden md:flex items-center gap-4">
            {timeStatus && (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  timeStatus.isOpen
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
                title={timeStatus.nextStatusMessage}
                id="karachi-status-badge"
              >
                <span className={`w-2 h-2 rounded-full ${timeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                <span className="font-mono text-[11px]">Karachi: {timeStatus.currentTimeStr}</span>
                <span className="text-[10px] font-medium opacity-85">({timeStatus.isOpen ? 'Open' : 'Closed'})</span>
              </div>
            )}

            <button
              onClick={() => onOpenBooking()}
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-medium text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-pink-100 transition-all duration-200"
              id="header-book-btn"
            >
              Book Slot
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            {timeStatus && (
              <div
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border ${
                  timeStatus.isOpen
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${timeStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                <span>{timeStatus.isOpen ? 'Open' : 'Closed'}</span>
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-pink-600 p-2"
              aria-label="Toggle Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-pink-100 overflow-hidden shadow-inner"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-3 pb-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-700 hover:text-pink-600 font-semibold text-base py-2 border-b border-pink-50/50"
                >
                  {item.label}
                </a>
              ))}
              {timeStatus && (
                <div className="text-xs text-gray-500 py-1 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-pink-400" />
                  <span>{timeStatus.nextStatusMessage}</span>
                </div>
              )}
              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full text-center bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold py-3 rounded-xl shadow-md"
                  id="mobile-book-btn"
                >
                  Book Appointment Now
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.contactPhone}`}
                  className="w-full text-center bg-pink-50 text-pink-600 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 border border-pink-100"
                  id="mobile-call-btn"
                >
                  <Phone className="w-4 h-4" />
                  Call: {BUSINESS_INFO.contactDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
