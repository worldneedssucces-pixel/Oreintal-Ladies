import { motion } from 'motion/react';
import { Heart, Sparkles, MessageCircle, ArrowRight, Instagram, Phone } from 'lucide-react';
import { BUSINESS_INFO, GALLERY_IMAGES } from '../data';

interface HeroProps {
  onOpenBooking: (service?: 'gym' | 'salon', itemName?: string) => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-tr from-pink-50 via-rose-50/20 to-white" id="hero-section">
      {/* Decorative Floating Petals (Feminine / Floral Touch) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Pink Petal 1 */}
        <motion.div
          animate={{
            y: [0, 40, 0],
            rotate: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-24 left-[10%] w-10 h-10 bg-gradient-to-tr from-pink-200/50 to-rose-200/50 rounded-tr-[50%] rounded-bl-[50%] blur-[1px]"
        />
        {/* Soft Pink Petal 2 */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, -20, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-32 left-[5%] w-12 h-12 bg-gradient-to-br from-pink-100/60 to-rose-100/60 rounded-tl-[50%] rounded-br-[50%] blur-[1px]"
        />
        {/* Soft Pink Petal 3 */}
        <motion.div
          animate={{
            y: [0, 50, 0],
            rotate: [0, 25, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-40 right-[15%] w-8 h-8 bg-gradient-to-tl from-pink-200/40 to-rose-100/40 rounded-tr-[50%] rounded-bl-[50%] blur-[2px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Brand Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            {/* Exclusive Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-100/80 text-pink-700 font-bold text-xs tracking-wider uppercase border border-pink-200 shadow-sm mx-auto lg:mx-0"
              id="ladies-only-badge"
            >
              <Heart className="w-3.5 h-3.5 fill-pink-600 text-pink-600" />
              Strictly Ladies Only • safe & secure
            </motion.div>

            {/* Headline */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight"
                id="hero-heading"
              >
                Reinvent Your Glow at <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                  Oriental Fitness
                </span>
                <span className="text-gray-800 text-2xl md:text-3xl block font-medium mt-2">
                  GYM and Beauty Salon
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-gray-600 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
                id="hero-description"
              >
                Your private haven for transformation in Gulberg Town, Karachi. Experience premium ladies-only weight management, cardio aerobics, and expert-led hair Nanoplasty/Keratin clinics.
              </motion.p>
            </div>

            {/* Interactive Grid of Core services highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-md md:max-w-xl mx-auto lg:mx-0"
              id="services-mini-grid"
            >
              <div className="p-3 bg-white/65 border border-pink-50 rounded-2xl flex items-center gap-2 shadow-sm">
                <span className="text-xl">🏃‍♀️</span>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-gray-800 leading-none">Cardio & Gym</h4>
                  <span className="text-[10px] text-gray-400">Treadmill, Zumba, Yoga</span>
                </div>
              </div>
              <div className="p-3 bg-white/65 border border-pink-50 rounded-2xl flex items-center gap-2 shadow-sm">
                <span className="text-xl">💇‍♀️</span>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-gray-800 leading-none">Hair Care</h4>
                  <span className="text-[10px] text-gray-400">Nanoplasty, Keratin</span>
                </div>
              </div>
              <div className="p-3 bg-white/65 border border-pink-50 rounded-2xl flex items-center gap-2 shadow-sm col-span-2 sm:col-span-1">
                <span className="text-xl">🏆</span>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-gray-800 leading-none">Expert Coach</h4>
                  <span className="text-[10px] text-gray-400">Female Trainer Guidance</span>
                </div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              id="hero-actions"
            >
              <button
                onClick={() => onOpenBooking()}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-pink-100 transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base group"
                id="hero-book-now-btn"
              >
                Book Appointment <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <a
                href="#gym-section"
                className="bg-white hover:bg-pink-50 text-pink-600 font-semibold px-8 py-4 rounded-2xl border border-pink-200 shadow-sm transition-all duration-200 flex items-center justify-center gap-2 text-sm md:text-base"
                id="hero-explore-btn"
              >
                Explore Gym Packages
              </a>
            </motion.div>

            {/* Social Proof Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-6 text-gray-400 text-xs border-t border-pink-100/30 pt-6"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((num) => (
                  <div key={num} className="w-8 h-8 rounded-full border-2 border-white bg-pink-200 flex items-center justify-center text-[10px] font-bold text-pink-700 font-mono">
                    {['A', 'M', 'F', 'J'][num - 1]}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex text-amber-400 text-xs font-bold">★★★★★</div>
                <span className="text-[11px] font-medium text-gray-500">Loved by 150+ Gulberg Ladies</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Showcase Grid of Real Gym Interior Pictures */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-gallery-showcase"
          >
            {/* Background design accents */}
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-pink-100 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-rose-100 rounded-full blur-3xl pointer-events-none -z-10" />

            {/* Elegant stack grid matching uploaded real interior pictures */}
            <div className="grid grid-cols-2 gap-4">
              {GALLERY_IMAGES.map((img, index) => (
                <div
                  key={index}
                  className={`relative rounded-3xl overflow-hidden shadow-md border-2 border-white group aspect-square ${
                    index === 2 ? 'col-span-2 aspect-[2/1]' : ''
                  }`}
                  id={`hero-gallery-card-${index}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-pink-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-white text-xs font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-pink-300" />
                        {img.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive floating note badge */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -bottom-6 -right-2 bg-white/95 backdrop-blur-sm p-3.5 rounded-2xl shadow-xl border border-pink-100 max-w-[170px]"
              id="hero-floating-badge"
            >
              <div className="flex items-center gap-1.5 text-pink-500 text-xs font-bold mb-1">
                <Heart className="w-3.5 h-3.5 fill-pink-500" />
                Your Safe Space
              </div>
              <p className="text-[10px] text-gray-500 leading-tight">
                Complete privacy from street view, and 100% ladies-only staff.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
