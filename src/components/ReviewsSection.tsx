import { useState } from 'react';
import { Star, MessageSquareQuote, ChevronRight, Heart, Sparkles } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewsSection() {
  const [filterRating] = useState<number | null>(null);

  const filteredReviews = filterRating
    ? REVIEWS.filter((r) => r.rating === filterRating)
    : REVIEWS;

  // Generate initials instead of avatar face
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <section className="py-20 bg-white overflow-hidden relative" id="reviews-section">
      {/* Decorative floral elements */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-rose-50 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-50 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-50 text-pink-700 font-bold text-xs uppercase tracking-wide">
            <MessageSquareQuote className="w-4 h-4 text-pink-500" />
            100% Real Reviews
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            What Gulberg Ladies Say About Us
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            Safe environment, encouraging trainers, and fantastic beauty formulas. Here are authentic reviews left by our amazing community members.
          </p>
        </div>

        {/* Masonry or Grid of reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviews-grid-container">
          {filteredReviews.map((review, index) => {
            // Give specific reviews a pink accent background
            const isFeatured = index === 0 || index === 5;
            
            return (
              <div
                key={review.id}
                className={`p-6 md:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between hover:shadow-lg ${
                  isFeatured
                    ? 'bg-gradient-to-tr from-pink-500/5 to-rose-400/10 border-pink-100 shadow-md shadow-pink-50/20'
                    : 'bg-white border-gray-100 hover:border-pink-100'
                }`}
                id={`review-card-${review.id}`}
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-700 text-sm leading-relaxed italic">
                    "{review.text}"
                  </p>
                </div>

                {/* Author Info (Explicitly no face, only gorgeous floral letter tags) */}
                <div className="mt-6 pt-6 border-t border-dashed border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink-100 text-pink-700 font-bold text-xs flex items-center justify-center font-mono border border-pink-200/50 relative flex-shrink-0">
                    {getInitials(review.author)}
                    {/* Corner sparkly dot */}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-pink-400 border-2 border-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800 leading-none">
                      {review.author}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest block mt-1">
                      Verified Member
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Small Review Accent Banner */}
        <div className="mt-12 p-8 bg-gradient-to-r from-pink-50 to-rose-50 rounded-3xl border border-pink-100/50 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-sans font-bold text-gray-800 text-lg flex items-center gap-1.5 justify-center sm:justify-start">
              <Sparkles className="w-4 h-4 text-pink-500" /> Join Our Safe Community
            </h4>
            <p className="text-gray-500 text-xs">
              Every trainer and beauty staff member is committed to maintaining a secure, hygienic, and encouraging sanctuary.
            </p>
          </div>
          <a
            href={`https://www.instagram.com/oriental_fitness_gym__saloon/`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white text-pink-600 border border-pink-200 hover:bg-pink-50 text-xs font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 shadow-sm"
          >
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
            Check Our Instagram Stories
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
