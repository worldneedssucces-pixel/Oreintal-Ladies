import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Sparkles, MessageCircle, Heart } from 'lucide-react';
import { BookingDetails, HairLength } from '../types';
import { BUSINESS_INFO, GYM_PACKAGES, SALON_TREATMENTS, SALON_HAIR_PRICING, TREADMILL_ADDONS } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: 'gym' | 'salon';
  initialItemName?: string;
}

export default function BookingModal({ isOpen, onClose, initialService = 'gym', initialItemName }: BookingModalProps) {
  const [details, setDetails] = useState<BookingDetails>({
    name: '',
    phone: '',
    serviceType: initialService,
    selectedPackage: initialService === 'gym' ? (initialItemName || GYM_PACKAGES[0].name) : undefined,
    selectedTreatment: initialService === 'salon' ? (initialItemName || SALON_TREATMENTS[0].name) : undefined,
    hairLength: initialService === 'salon' ? 'Shoulder' : undefined,
    treadmillAddon: 'none',
    date: '',
    time: '',
  });

  const [formError, setFormError] = useState('');

  // Update when initial values change
  useEffect(() => {
    if (isOpen) {
      setDetails({
        name: '',
        phone: '',
        serviceType: initialService,
        selectedPackage: initialService === 'gym' ? (initialItemName || GYM_PACKAGES[0].name) : undefined,
        selectedTreatment: initialService === 'salon' ? (initialItemName || SALON_TREATMENTS[0].name) : undefined,
        hairLength: initialService === 'salon' ? 'Shoulder' : undefined,
        treadmillAddon: 'none',
        date: '',
        time: '',
      });
      setFormError('');
    }
  }, [isOpen, initialService, initialItemName]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (type: 'gym' | 'salon') => {
    setDetails((prev) => ({
      ...prev,
      serviceType: type,
      selectedPackage: type === 'gym' ? GYM_PACKAGES[0].name : undefined,
      selectedTreatment: type === 'salon' ? SALON_TREATMENTS[0].name : undefined,
      hairLength: type === 'salon' ? 'Shoulder' : undefined,
      treadmillAddon: type === 'gym' ? 'none' : undefined,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.name.trim() || !details.phone.trim() || !details.date || !details.time) {
      setFormError('Please fill in all fields (Name, Phone, Date, and Time).');
      return;
    }

    setFormError('');

    // Construct highly attractive WhatsApp Message
    let message = `🌸 *Booking Request - Oriental Fitness Gym & Salon* 🌸\n\n`;
    message += `👤 *Client Name:* ${details.name}\n`;
    message += `📞 *Phone/Contact:* ${details.phone}\n`;
    message += `📅 *Date:* ${details.date}\n`;
    message += `⏰ *Time Slot:* ${details.time}\n\n`;

    if (details.serviceType === 'gym') {
      message += `💪 *Service:* Ladies GYM Membership\n`;
      message += `📦 *Selected Package:* ${details.selectedPackage}\n`;
      if (details.treadmillAddon && details.treadmillAddon !== 'none') {
        const addonObj = TREADMILL_ADDONS.find((a) => a.time === details.treadmillAddon);
        message += `🏃‍♀️ *Treadmill Add-on:* ${addonObj?.label} (+${addonObj?.price} PKR)\n`;
      }
    } else {
      message += `💇‍♀️ *Service:* Beauty Salon Treatment\n`;
      message += `✨ *Selected Treatment:* ${details.selectedTreatment}\n`;
      message += `📏 *Hair Length:* ${details.hairLength}\n`;
      const priceObj = SALON_HAIR_PRICING.find((p) => p.length === details.hairLength);
      message += `💰 *Estimated Price:* ${priceObj?.price} PKR\n`;
    }

    message += `\n*Please confirm availability for this slot. Thank you!* 💖`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `${BUSINESS_INFO.whatsappBase}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-pink-950/40 backdrop-blur-md"
          id="modal-backdrop"
        />

        {/* Modal Content Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-pink-100/50 z-10"
          id="booking-modal-card"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 p-6 text-white text-center overflow-hidden">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors duration-200"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex justify-center mb-1">
              <Heart className="w-6 h-6 fill-white text-white animate-pulse" />
            </div>
            <h3 className="font-sans text-2xl font-bold tracking-tight">Ladies-Only Booking</h3>
            <p className="text-pink-50 text-sm mt-1">Book your VIP slot instantly via WhatsApp</p>

            {/* Decorative organic bubbles */}
            <div className="absolute -left-10 -bottom-10 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -right-10 -top-10 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5" id="booking-form">
            {/* Service Type Toggle */}
            <div className="space-y-2">
              <label className="text-gray-700 text-sm font-medium flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-pink-500" />
                Select Service Category
              </label>
              <div className="grid grid-cols-2 gap-3 bg-pink-50/50 p-1.5 rounded-2xl border border-pink-100">
                <button
                  type="button"
                  onClick={() => handleServiceChange('gym')}
                  className={`py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    details.serviceType === 'gym'
                      ? 'bg-white text-pink-600 shadow-sm border border-pink-100'
                      : 'text-gray-500 hover:text-pink-500'
                  }`}
                  id="toggle-gym-service"
                >
                  🏋️‍♀️ Fitness Gym
                </button>
                <button
                  type="button"
                  onClick={() => handleServiceChange('salon')}
                  className={`py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    details.serviceType === 'salon'
                      ? 'bg-white text-pink-600 shadow-sm border border-pink-100'
                      : 'text-gray-500 hover:text-pink-500'
                  }`}
                  id="toggle-salon-service"
                >
                  💇‍♀️ Beauty Salon
                </button>
              </div>
            </div>

            {/* Form Fields container */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Client Name */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-gray-600 text-sm font-medium">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={details.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Alisha Khan"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all duration-200 text-sm placeholder-gray-400"
                />
              </div>

              {/* Phone/WhatsApp */}
              <div className="space-y-1.5">
                <label htmlFor="phone" className="text-gray-600 text-sm font-medium">Contact / WhatsApp Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={details.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 03001234567"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all duration-200 text-sm placeholder-gray-400"
                />
              </div>
            </div>

            {/* Dynamic Options based on Service */}
            {details.serviceType === 'gym' ? (
              <div className="space-y-4 bg-rose-50/30 p-4 rounded-2xl border border-rose-100/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Gym Package */}
                  <div className="space-y-1.5">
                    <label htmlFor="selectedPackage" className="text-gray-600 text-sm font-medium">Select Package</label>
                    <select
                      id="selectedPackage"
                      name="selectedPackage"
                      value={details.selectedPackage}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-sm"
                    >
                      {GYM_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.name}>
                          {pkg.name} ({pkg.tagline})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Treadmill Addon */}
                  <div className="space-y-1.5">
                    <label htmlFor="treadmillAddon" className="text-gray-600 text-sm font-medium">Treadmill (Optional Addon)</label>
                    <select
                      id="treadmillAddon"
                      name="treadmillAddon"
                      value={details.treadmillAddon}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-sm"
                    >
                      {TREADMILL_ADDONS.map((add) => (
                        <option key={add.time} value={add.time}>
                          {add.label} {add.price > 0 ? `(+${add.price} PKR)` : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 bg-rose-50/30 p-4 rounded-2xl border border-rose-100/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Salon Treatment */}
                  <div className="space-y-1.5">
                    <label htmlFor="selectedTreatment" className="text-gray-600 text-sm font-medium">Hair Treatment</label>
                    <select
                      id="selectedTreatment"
                      name="selectedTreatment"
                      value={details.selectedTreatment}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-sm"
                    >
                      {SALON_TREATMENTS.map((tr) => (
                        <option key={tr.name} value={tr.name}>
                          {tr.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Hair Length & Pricing */}
                  <div className="space-y-1.5">
                    <label htmlFor="hairLength" className="text-gray-600 text-sm font-medium">Estimated Hair Length</label>
                    <select
                      id="hairLength"
                      name="hairLength"
                      value={details.hairLength}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-sm"
                    >
                      {SALON_HAIR_PRICING.map((hp) => (
                        <option key={hp.length} value={hp.length}>
                          {hp.length} (PKR {hp.price.toLocaleString()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Date and Time selectors */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="date" className="text-gray-600 text-sm font-medium flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-pink-400" />
                  Select Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={details.date}
                  onChange={handleInputChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all duration-200 text-sm bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="time" className="text-gray-600 text-sm font-medium flex items-center gap-1">
                  <Clock className="w-4 h-4 text-pink-400" />
                  Select Time
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={details.time}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none transition-all duration-200 text-sm bg-white"
                />
              </div>
            </div>

            {/* Errors */}
            {formError && (
              <p className="text-red-500 text-xs font-medium text-center" id="booking-error-msg">
                {formError}
              </p>
            )}

            {/* Footer Action */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-pink-100 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base mt-2"
              id="submit-booking-btn"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              Book on WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
