import { useState } from 'react';
import { Sparkles, Check, MessageCircle, HelpCircle, Heart } from 'lucide-react';
import { SALON_TREATMENTS, SALON_HAIR_PRICING, BUSINESS_INFO } from '../data';
import { HairLength } from '../types';

interface SalonSectionProps {
  onOpenBooking: (service?: 'gym' | 'salon', itemName?: string) => void;
}

export default function SalonSection({ onOpenBooking }: SalonSectionProps) {
  const [selectedLength, setSelectedLength] = useState<HairLength>('Shoulder');
  const [selectedTreatment, setSelectedTreatment] = useState<string>(SALON_TREATMENTS[0].name);

  // Find price based on length
  const getPriceForLength = (length: HairLength) => {
    return SALON_HAIR_PRICING.find((p) => p.length === length)?.price || 0;
  };

  const activePrice = getPriceForLength(selectedLength);

  const lengthGuides: Record<HairLength, string> = {
    Short: 'Above chin / boy cut length',
    Neck: 'Resting on the neckline or chin',
    Shoulder: 'Touching the top of your shoulders',
    Long: 'Mid-back, below shoulder blades',
    'Very Long': 'Waist length or lower',
  };

  return (
    <section className="py-20 bg-pink-50/20 overflow-hidden relative" id="salon-section">
      {/* Decorative floral backgrounds */}
      <div className="absolute top-1/4 left-0 w-36 h-36 bg-pink-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-48 h-48 bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
            Oriental Hair Clinic & Beauty Salon
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Hair & Nanoplasty Treatments
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Professional smoothing, deep nutrition, and frizz-free locks. Our products are gentle, safety-tested, and applied with care by ladies-only hair styling experts.
          </p>
        </div>

        {/* Catalog & Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Services List (6 Columns) */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-sans text-xl font-bold text-gray-800 flex items-center gap-2">
                <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                Specialized Treatments
              </h3>

              <div className="space-y-4" id="salon-treatments-list">
                {SALON_TREATMENTS.map((tr) => {
                  const isActive = selectedTreatment === tr.name;
                  return (
                    <div
                      key={tr.name}
                      onClick={() => setSelectedTreatment(tr.name)}
                      className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                        isActive
                          ? 'bg-white border-pink-300 shadow-md ring-1 ring-pink-100'
                          : 'bg-white/60 border-gray-100 hover:border-pink-100 hover:bg-white'
                      }`}
                      id={`treatment-card-${tr.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`font-bold text-sm md:text-base ${isActive ? 'text-pink-600' : 'text-gray-800'}`}>
                          {tr.name}
                        </span>
                        {isActive && (
                          <span className="bg-pink-100 text-pink-700 text-[9px] font-bold uppercase px-2.5 py-1 rounded-full">
                            Selected
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {tr.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Note about Nanoplasty */}
            <div className="bg-rose-50/50 p-4 rounded-2xl border border-rose-100/50 text-left text-xs text-gray-600 mt-4">
              ✨ <strong>Why Nanoplasty?</strong> It is the latest standard in healthy hair smoothing. Unlike older keratin variants, Nanoplasty infuses amino acids and healthy nutrients directly to straighten without harmful chemical gas, leaving a safe, odorless, and highly shiny gloss!
            </div>
          </div>

          {/* Right Side: Interactive length pricing calculator (6 Columns) */}
          <div className="lg:col-span-6 bg-gradient-to-br from-pink-500 via-rose-400 to-pink-500 rounded-3xl p-6 md:p-8 text-white flex flex-col justify-between shadow-xl relative overflow-hidden" id="salon-pricing-calculator">
            
            {/* Background sparkle graphics */}
            <div className="absolute top-1/2 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 px-3 py-1 rounded-full">
                  Length Estimator & Price
                </span>
                <span className="flex text-pink-100 text-xs font-bold gap-0.5">⭐⭐⭐⭐⭐ Beauty Salon</span>
              </div>

              <div>
                <h4 className="font-sans text-2xl font-bold tracking-tight">
                  Hair Treatment Price Calculator
                </h4>
                <p className="text-pink-50 text-xs mt-1">
                  Pricing is simple and locks in automatically based strictly on hair length!
                </p>
              </div>

              {/* Selector for Hair Lengths */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-semibold block text-pink-100">
                  Step 1: Choose Your Current Hair Length
                </span>
                
                <div className="grid grid-cols-5 gap-1.5" id="length-selectors-grid">
                  {SALON_HAIR_PRICING.map((hp) => {
                    const isSelected = selectedLength === hp.length;
                    return (
                      <button
                        key={hp.length}
                        type="button"
                        onClick={() => setSelectedLength(hp.length)}
                        className={`py-3.5 rounded-xl text-[10px] md:text-xs font-bold transition-all flex flex-col items-center justify-between gap-1 border ${
                          isSelected
                            ? 'bg-white text-pink-600 border-white shadow-md'
                            : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                        }`}
                        id={`length-btn-${hp.length.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <span className="block opacity-90">{hp.length}</span>
                        <span className={`block text-[8px] font-mono ${isSelected ? 'text-pink-500' : 'text-pink-200'}`}>
                          {hp.price / 1000}K
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Length help text */}
                <p className="text-pink-50/90 text-xs italic bg-white/10 px-3.5 py-2 rounded-xl flex items-center gap-1.5 border border-white/5" id="length-guidance-text">
                  <HelpCircle className="w-3.5 h-3.5 text-pink-200 flex-shrink-0" />
                  Guide: {lengthGuides[selectedLength]}
                </p>
              </div>

              {/* Active treatment summary block */}
              <div className="bg-white/10 border border-white/10 p-4 rounded-2xl space-y-2">
                <div className="flex justify-between items-center text-xs text-pink-100">
                  <span>Selected Formula</span>
                  <span>Estimated Total</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-base font-bold text-white flex items-center gap-1">
                    <Check className="w-4 h-4 text-pink-200" /> {selectedTreatment}
                  </span>
                  <span className="text-3xl font-black text-white font-mono">
                    {activePrice.toLocaleString()} <span className="text-xs font-semibold">PKR</span>
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="relative z-10 pt-6 mt-6 border-t border-white/15">
              <button
                onClick={() => onOpenBooking('salon', selectedTreatment)}
                className="w-full bg-white text-pink-600 hover:bg-pink-50 font-bold py-4 rounded-2xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base"
                id="salon-calc-book-btn"
              >
                <MessageCircle className="w-5 h-5 fill-current text-pink-500" />
                Book Hair Slot on WhatsApp
              </button>
              
              <p className="text-center text-[10px] text-pink-100/70 mt-3">
                * Prices are fixed as listed above. Bookings will direct you to WhatsApp to coordinate timings with our stylist.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
