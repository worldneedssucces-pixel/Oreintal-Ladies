import { useState } from 'react';
import { Dumbbell, Check, Sparkles, MessageCircle, Heart, Flame } from 'lucide-react';
import { GYM_PACKAGES, TREADMILL_ADDONS } from '../data';

interface GymSectionProps {
  onOpenBooking: (service?: 'gym' | 'salon', itemName?: string) => void;
}

export default function GymSection({ onOpenBooking }: GymSectionProps) {
  // Store selected treadmill addon for each package ID
  const [selectedAddons, setSelectedAddons] = useState<Record<string, string>>({
    'pkg-1': 'none',
    'pkg-2': 'none',
    'pkg-3': 'none',
    'pkg-4': 'none',
  });

  // Estimated/standard base pricing since actual is custom/offline
  const basePrices: Record<string, number> = {
    'pkg-1': 5500, // Full Treadmill Package
    'pkg-2': 4000, // Without Treadmill
    'pkg-3': 3000, // Flexible classes
    'pkg-4': 8000, // 80 day schedule
  };

  const handleAddonChange = (packageId: string, addonTime: string) => {
    setSelectedAddons((prev) => ({
      ...prev,
      [packageId]: addonTime,
    }));
  };

  const calculateTotalPrice = (packageId: string) => {
    const base = basePrices[packageId];
    const addonKey = selectedAddons[packageId];
    const addonPrice = TREADMILL_ADDONS.find((a) => a.time === addonKey)?.price || 0;
    return base + addonPrice;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-pink-50/30 overflow-hidden relative" id="gym-section">
      {/* Visual Accents */}
      <div className="absolute top-10 right-0 w-32 h-32 bg-pink-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-0 w-40 h-40 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-700 font-bold text-xs uppercase tracking-wider">
            <Dumbbell className="w-3.5 h-3.5 text-pink-600 animate-bounce" />
            Oriental Fitness Club
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Ladies Gym Memberships & Packages
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            All fitness packages include our specialized female training supervisor, secure privacy, and clean equipment tailored specifically for ladies' health.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="gym-packages-grid">
          {GYM_PACKAGES.map((pkg) => {
            const currentAddon = selectedAddons[pkg.id];
            const isPkgOne = pkg.id === 'pkg-1';
            const isPkgFour = pkg.id === 'pkg-4';

            return (
              <div
                key={pkg.id}
                className={`bg-white rounded-3xl border transition-all duration-300 flex flex-col h-full relative ${
                  isPkgFour
                    ? 'border-pink-300 shadow-xl shadow-pink-100/50 scale-[1.01] md:scale-[1.02] ring-2 ring-pink-400/20'
                    : 'border-gray-100 hover:border-pink-200 shadow-md hover:shadow-lg'
                }`}
                id={`gym-package-card-${pkg.id}`}
              >
                {/* Popular / Best Value Ribbon */}
                {isPkgFour && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                    <Flame className="w-3.5 h-3.5 fill-white" />
                    Highly Recommended
                  </div>
                )}

                {/* Card Top / Header */}
                <div className="p-6 pb-0 space-y-3">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-pink-500 uppercase">
                    {pkg.name}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">
                    {pkg.tagline}
                  </h3>
                  <div className="bg-pink-50/50 text-pink-700 px-3 py-1.5 rounded-xl text-xs font-semibold inline-block">
                    ⏱️ {pkg.duration}
                  </div>
                </div>

                {/* Divider */}
                <hr className="border-gray-100 mt-5 mx-6" />

                {/* Card Middle: Exercises & Machines Included */}
                <div className="p-6 space-y-4 flex-grow">
                  {/* Class options */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Group Classes (30 min)
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {pkg.physicalExercise.map((ex) => (
                        <span
                          key={ex}
                          className="px-2.5 py-1 bg-rose-50 text-rose-600 rounded-lg text-[10px] font-bold"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Machine layout */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Machine Workouts
                    </h4>
                    <p className="text-xs text-gray-700 font-medium">
                      {pkg.machineWorkout[0]}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold ${
                        pkg.hasTreadmill ? 'text-emerald-600' : 'text-gray-400'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      Treadmill: {pkg.hasTreadmill ? 'Included' : 'Not Included'}
                    </span>
                  </div>

                  {/* Bullet features list */}
                  <div className="space-y-1.5 pt-3 border-t border-dashed border-gray-100">
                    {pkg.features.map((feat, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-gray-500">
                        <Check className="w-3.5 h-3.5 text-pink-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Treadmill Addon selector */}
                {!pkg.hasTreadmill && (
                  <div className="px-6 pb-4 pt-1 bg-pink-50/20 border-t border-dashed border-pink-100/50">
                    <label htmlFor={`addon-select-${pkg.id}`} className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                      ⚙️ Optional Treadmill Addon
                    </label>
                    <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-pink-100/60 shadow-inner">
                      {TREADMILL_ADDONS.map((addon) => (
                        <button
                          key={addon.time}
                          type="button"
                          onClick={() => handleAddonChange(pkg.id, addon.time)}
                          className={`py-1 rounded-lg text-[9px] font-bold transition-all ${
                            currentAddon === addon.time
                              ? 'bg-pink-500 text-white shadow-sm'
                              : 'text-gray-500 hover:bg-pink-50/50'
                          }`}
                        >
                          {addon.time === 'none' ? 'None' : addon.time === '10min' ? '10m' : '20m'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pricing / Booking Button Footer */}
                <div className="p-6 pt-0 bg-pink-50/15 border-t border-gray-100/60 rounded-b-3xl">
                  <div className="pt-5 pb-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">
                        Estimated Fee
                      </span>
                      <span className="text-2xl font-black text-gray-900 font-mono">
                        PKR {calculateTotalPrice(pkg.id).toLocaleString()}
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium block">
                        / month (recurring)
                      </span>
                    </div>

                    {/* Badge for treadmill pricing */}
                    {currentAddon !== 'none' && !pkg.hasTreadmill && (
                      <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold py-1 px-2 rounded-lg border border-emerald-100">
                        + Addon Saved
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onOpenBooking('gym', pkg.name)}
                    className={`w-full font-bold py-3 px-4 rounded-xl text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                      isPkgFour
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md hover:shadow-lg shadow-pink-200 hover:scale-[1.02]'
                        : 'bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-100/50'
                    }`}
                    id={`book-gym-btn-${pkg.id}`}
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    Book Membership Slot
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small Disclaimer Footer */}
        <div className="mt-8 text-center text-xs text-gray-400">
          * Treadmill prices are locked at: 10 min daily → 1,000 PKR | 20 min daily → 2,000 PKR. Enrollment fee may apply.
        </div>

      </div>
    </section>
  );
}
