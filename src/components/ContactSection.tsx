import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Instagram, Facebook, Share2, Sparkles, Send, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    message: '',
  });

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;

    const fullMessage = `🌸 *Quick Inquiry - Oriental* 🌸\n\n👤 *Inquirer:* ${formData.name}\n💬 *Question:* ${formData.message}`;
    const encoded = encodeURIComponent(fullMessage);
    const url = `${BUSINESS_INFO.whatsappBase}?text=${encoded}`;

    window.open(url, '_blank');
    setFormSent(true);
    setFormData({ name: '', message: '' });
  };

  return (
    <section className="py-20 bg-pink-50/10 overflow-hidden relative" id="contact-section">
      <div className="absolute top-1/2 left-0 w-32 h-32 bg-pink-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/2 right-0 w-32 h-32 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left: Contact Info & Quick Form (7 Columns) */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-between text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 text-pink-700 font-bold text-xs uppercase tracking-wide">
                <MapPin className="w-4 h-4 text-pink-500 animate-bounce" />
                Find Us in Karachi
              </div>
              <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                Get in Touch & <br />
                <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                  Visit Our Sanctuary
                </span>
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                We are conveniently located in Federal B Area Block 16, Gulberg Town. Check our social pages or send a quick WhatsApp chat directly to our team!
              </p>
            </div>

            {/* Quick Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Call/WhatsApp */}
              <div className="p-5 bg-white rounded-3xl border border-gray-100/60 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Call & WhatsApp</h4>
                  <p className="text-base font-bold text-gray-800 mt-0.5">{BUSINESS_INFO.contactDisplay}</p>
                  <a
                    href={BUSINESS_INFO.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 mt-1.5"
                  >
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>

              {/* Card 2: Location Plus Code */}
              <div className="p-5 bg-white rounded-3xl border border-gray-100/60 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Google Maps Plus-code</h4>
                  <p className="text-xs font-mono font-bold text-gray-800 mt-1">{BUSINESS_INFO.plusCode}</p>
                  <a
                    href="https://maps.google.com/?q=W3PH+RF+Gulberg+Town+Karachi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-pink-600 hover:text-pink-700 flex items-center gap-1 mt-1.5"
                  >
                    Navigate on Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Address copy card */}
            <div className="bg-white p-5 rounded-3xl border border-pink-100/40 shadow-sm flex items-start gap-4 justify-between">
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest">Official Address</span>
                <p className="text-gray-700 text-sm font-semibold leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="p-3 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors"
                title="Copy Address"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Direct Social Shortcuts */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Follow Our Social Updates</span>
              <div className="flex gap-3">
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:scale-[1.02] transition-transform"
                >
                  <Instagram className="w-4 h-4" />
                  Instagram Stories
                </a>
                <a
                  href={BUSINESS_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#1877F2] text-white font-bold text-xs flex items-center gap-2 shadow-md hover:scale-[1.02] transition-transform"
                >
                  <Facebook className="w-4 h-4 fill-current" />
                  Facebook Page
                </a>
              </div>
            </div>
          </div>

          {/* Right: Custom Inquiry Card & Map Visual (5 Columns) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-5">
              <h3 className="font-sans text-xl font-bold text-gray-800 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-pink-500" />
                Quick Question?
              </h3>
              
              <form onSubmit={handleQuickInquiry} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="inquiry-name" className="text-xs font-semibold text-gray-500">Your Name</label>
                  <input
                    type="text"
                    id="inquiry-name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Sana Lateef"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none text-sm transition-all bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inquiry-msg" className="text-xs font-semibold text-gray-500">How can we help you today?</label>
                  <textarea
                    id="inquiry-msg"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="e.g. Hi, are you open today? I would like to inquire about Zumba classes."
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-300 focus:ring-2 focus:ring-pink-100 outline-none text-sm transition-all resize-none bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send to WhatsApp
                </button>
              </form>
              
              {formSent && (
                <p className="text-emerald-600 text-xs font-medium text-center">
                  ✨ Redirected to WhatsApp chat! Thank you.
                </p>
              )}
            </div>

            {/* Mock/styled mini-map card in Gulberg Town Block 16 */}
            <div className="pt-6 mt-6 border-t border-gray-100 space-y-3">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                Gulberg Town Map Location
              </span>
              <a
                href="https://maps.google.com/?q=Plot+R+354,+Federal+B+Area+Block+16+Gulberg+Town,+Karachi,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-36 rounded-2xl overflow-hidden border border-gray-100 shadow-inner group"
              >
                {/* Visual mock map styling */}
                <div className="absolute inset-0 bg-[#E5E3DF] p-4 flex flex-col justify-between">
                  <div className="space-y-1.5 pointer-events-none">
                    {/* Grid lines to make it look like a vector map */}
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:16px_16px]" />
                    
                    {/* Fake map streets */}
                    <div className="absolute w-full h-3 bg-white top-1/3 -rotate-3" />
                    <div className="absolute w-2 h-full bg-white left-1/4" />
                    <div className="absolute w-2 h-full bg-white left-2/3" />
                    
                    {/* Marker */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-pink-500 flex items-center justify-center shadow-lg relative animate-bounce">
                        🌸
                      </div>
                      <span className="text-[9px] font-bold text-pink-700 bg-white/90 px-1.5 py-0.5 rounded shadow mt-1">
                        Oriental
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 w-full flex justify-end">
                    <span className="bg-white hover:bg-pink-50 text-pink-600 font-bold text-[9px] uppercase px-3 py-1.5 rounded-lg shadow-md border border-pink-100 flex items-center gap-1">
                      Open Directions →
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
