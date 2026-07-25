import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  ThumbsUp,
  Quote,
  CheckCircle2,
  MessageSquarePlus,
  Sparkles,
  MapPin,
  ExternalLink,
  Award,
  X,
  Send,
  UserCheck
} from 'lucide-react';

export interface ReviewItem {
  id: string;
  authorName: string;
  authorLocation: string;
  avatarUrl?: string;
  avatarBg: string;
  rating: number;
  date: string;
  isLocalGuide: boolean;
  localGuideReviewsCount?: number;
  highlightDish: string;
  category: 'wagyu' | 'broths' | 'booths' | 'halal' | 'general';
  reviewText: string;
  helpfulCount: number;
  userLiked?: boolean;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    authorName: 'Ahmad Faiz Razak',
    authorLocation: 'Cyberjaya, Selangor',
    avatarBg: 'bg-red-900 text-red-200 border-red-500',
    rating: 5,
    date: '2 days ago',
    isLocalGuide: true,
    localGuideReviewsCount: 84,
    highlightDish: 'Mala Spicy + Collagen Bone Broth & Australian Wagyu',
    category: 'broths',
    reviewText: 'Hands down the best steamboat and yakiniku spot in Cyberjaya! The dual-broth pot is brilliant: collagen broth was super rich and creamy, while the Mala gave just the right kick. The smoke-free tabletop grill for Wagyu beef cooked everything to perfection without smelling like smoke afterwards. Private booth seating gave us great privacy!',
    helpfulCount: 38
  },
  {
    id: 'rev-2',
    authorName: 'Samantha Tan',
    authorLocation: 'Puchong, Selangor',
    avatarBg: 'bg-amber-900 text-amber-200 border-amber-500',
    rating: 5,
    date: '1 week ago',
    isLocalGuide: true,
    localGuideReviewsCount: 142,
    highlightDish: 'Supreme Wagyu Feast Tier (RM 88/pax)',
    category: 'wagyu',
    reviewText: 'Incredible quality for an all-you-can-eat buffet! The marbled Wagyu slices literally melt on the tongue. Ordering via the QR code menu was super fast, meats arrived at our table within 3 minutes of tapping order. Highly recommend the truffle dipping sauce!',
    helpfulCount: 29
  },
  {
    id: 'rev-3',
    authorName: 'Nurul Hidayah & Family',
    authorLocation: 'Putrajaya',
    avatarBg: 'bg-rose-900 text-rose-200 border-rose-500',
    rating: 5,
    date: '2 weeks ago',
    isLocalGuide: false,
    highlightDish: 'Family Gathering in 8-Pax Private Wooden Booth',
    category: 'booths',
    reviewText: 'We celebrated my mother’s birthday here in their private Japanese wooden booth. The atmosphere felt straight out of Kyoto! Staff were extremely attentive and even helped us with birthday dessert arrangements. 100% Halal ingredients gave us complete peace of mind.',
    helpfulCount: 45
  },
  {
    id: 'rev-4',
    authorName: 'Dr. Kevin Lim',
    authorLocation: 'Cyberjaya Tech Hub',
    avatarBg: 'bg-zinc-800 text-zinc-200 border-zinc-600',
    rating: 5,
    date: '3 weeks ago',
    isLocalGuide: true,
    localGuideReviewsCount: 56,
    highlightDish: 'Signature Sukiyaki Broth & Free-Flow Match Ice Cream',
    category: 'halal',
    reviewText: 'Located conveniently at Street Mall Cyberjaya with ample parking. The Sukiyaki broth paired with raw dipping egg and Wagyu brisket was heavenly. Dessert bar with free-flow matcha soft serve and boba was a huge hit with the kids!',
    helpfulCount: 22
  },
  {
    id: 'rev-5',
    authorName: 'Siti Zulaikha',
    authorLocation: 'Cyberjaya, Selangor',
    avatarBg: 'bg-red-950 text-amber-300 border-amber-600',
    rating: 5,
    date: '1 month ago',
    isLocalGuide: true,
    localGuideReviewsCount: 110,
    highlightDish: 'Custom Combo Dual-Broth & Smokeless Grill',
    category: 'general',
    reviewText: 'Clean, spacious, fast service, and top-tier meats. Nikuya Shomin sets a new benchmark for hotpot in Shaftsbury/Street Mall Cyberjaya. Booking a table in advance on their app is super smooth and saved us a long queue on Friday night!',
    helpfulCount: 31
  }
];

export function ReviewsCarousel() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for new review
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('Cyberjaya Diner');
  const [newDish, setNewDish] = useState('Mala & Sukiyaki Broth');
  const [newCategory, setNewCategory] = useState<'wagyu' | 'broths' | 'booths' | 'halal' | 'general'>('general');
  const [newText, setNewText] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredReviews = activeCategory === 'all'
    ? reviews
    : reviews.filter(r => r.category === activeCategory);

  // Ensure currentIndex stays within bounds when filtering
  useEffect(() => {
    if (currentIndex >= filteredReviews.length) {
      setCurrentIndex(Math.max(0, filteredReviews.length - 1));
    }
  }, [filteredReviews.length, currentIndex]);

  // Autoplay functionality
  useEffect(() => {
    if (!isAutoplay || filteredReviews.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay, filteredReviews.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const toggleHelpful = (id: string) => {
    setReviews(prev => prev.map(rev => {
      if (rev.id === id) {
        const userLiked = !rev.userLiked;
        return {
          ...rev,
          userLiked,
          helpfulCount: userLiked ? rev.helpfulCount + 1 : rev.helpfulCount - 1
        };
      }
      return rev;
    }));
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newText.trim()) return;

    const createdReview: ReviewItem = {
      id: `rev-custom-${Date.now()}`,
      authorName: newName.trim(),
      authorLocation: newLocation.trim() || 'Cyberjaya Diner',
      avatarBg: 'bg-red-800 text-white border-red-400',
      rating: newRating,
      date: 'Just now',
      isLocalGuide: true,
      localGuideReviewsCount: 12,
      highlightDish: newDish.trim() || 'All-You-Can-Eat Hotpot & Yakiniku',
      category: newCategory,
      reviewText: newText.trim(),
      helpfulCount: 1
    };

    setReviews([createdReview, ...reviews]);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setShowAddModal(false);
      setNewName('');
      setNewText('');
      setActiveCategory('all');
      setCurrentIndex(0);
    }, 1800);
  };

  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-zinc-950/80 border-t border-zinc-900">
      {/* Subtle Crimson Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-red-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/60 text-amber-300 text-xs font-bold tracking-wider uppercase">
            {/* SVG Google G Icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.8-.7-1.4-1.8-1.8-3z" />
              <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 22.3 12 23z" />
            </svg>
            <span>[Placeholder] Google Reviews Preview</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-jp-serif tracking-tight">
            Grand Opening Preview & Sample Reviews
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-medium">
            <span className="text-amber-400 font-bold">[Opening Soon Note]</span> As Nikuya Shomin is opening soon at Street Mall Cyberjaya, these sample Google reviews showcase our early VIP tasting feedback and expected guest experiences!
          </p>
        </div>

        {/* Overall Rating Score Bar & Action */}
        <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 mb-10 shadow-2xl backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Big Rating Badge */}
            <div className="flex items-center gap-3 bg-zinc-950 px-5 py-3 rounded-2xl border border-zinc-800 shadow-inner">
              <span className="text-4xl font-black text-amber-400 font-mono">5.0</span>
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-amber-300/80 font-bold block mt-0.5">Placeholder Target Score</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-white font-bold text-sm justify-center sm:justify-start">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Pre-Opening Tasting Feedback & Sample Reviews</span>
              </div>
              <p className="text-xs text-zinc-400">Street Mall Cyberjaya • Official Store Opening Coming Soon!</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-red-950/60 border border-red-500 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4 text-amber-300" />
              <span>Write a Google Review</span>
            </button>
          </div>
        </div>

        {/* Filter Category Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'wagyu', label: 'Wagyu Yakiniku' },
            { id: 'broths', label: 'Steamboat Broths' },
            { id: 'booths', label: 'Private Booths' },
            { id: 'halal', label: 'Halal & Family' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setCurrentIndex(0);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-red-950 text-amber-300 border-red-500 shadow-md shadow-red-950/50'
                  : 'bg-zinc-900/80 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Carousel Container */}
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 text-zinc-400 text-sm">
            No reviews found in this category yet.
          </div>
        ) : (
          <div className="relative" onMouseEnter={() => setIsAutoplay(false)} onMouseLeave={() => setIsAutoplay(true)}>
            
            {/* Carousel Navigation Buttons */}
            <div className="hidden sm:flex items-center justify-between absolute top-1/2 -left-5 -right-5 -translate-y-1/2 z-20 pointer-events-none">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-zinc-900/90 hover:bg-red-600 text-white border border-zinc-700 hover:border-red-500 shadow-2xl flex items-center justify-center transition-all cursor-pointer pointer-events-auto backdrop-blur-md"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-zinc-900/90 hover:bg-red-600 text-white border border-zinc-700 hover:border-red-500 shadow-2xl flex items-center justify-center transition-all cursor-pointer pointer-events-auto backdrop-blur-md"
                aria-label="Next review"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Active Card Frame */}
            <div className="overflow-hidden py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={filteredReviews[currentIndex].id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="bg-gradient-to-b from-zinc-900 via-zinc-900/95 to-zinc-950 border border-zinc-800 hover:border-red-600/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative"
                >
                  {/* Google Icon Badge in Top Corner */}
                  <div className="absolute top-6 right-6 flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-300/90 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-500/50">
                      [Placeholder] Sample Review
                    </span>
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
                      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                      <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9c-.8-.7-1.4-1.8-1.8-3z" />
                      <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 22.3 12 23z" />
                    </svg>
                  </div>

                  {/* Author Header */}
                  <div className="flex items-start gap-4 mb-6 pr-20">
                    {/* Avatar Initials Circle */}
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-base border-2 shadow-md shrink-0 ${filteredReviews[currentIndex].avatarBg}`}>
                      {filteredReviews[currentIndex].authorName.charAt(0)}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-extrabold text-lg text-white font-jp-serif">
                          {filteredReviews[currentIndex].authorName}
                        </h4>
                        {filteredReviews[currentIndex].isLocalGuide && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/50">
                            <Award className="w-3 h-3 text-amber-400" />
                            <span>Local Guide ({filteredReviews[currentIndex].localGuideReviewsCount} reviews)</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-red-500" />
                          {filteredReviews[currentIndex].authorLocation}
                        </span>
                        <span>•</span>
                        <span>{filteredReviews[currentIndex].date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating Stars & Highlighted Dish Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-zinc-800">
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(filteredReviews[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-amber-300 font-mono ml-1">5.0</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-red-950/60 border border-red-600/40 text-red-200 text-xs font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Favorite: {filteredReviews[currentIndex].highlightDish}</span>
                    </div>
                  </div>

                  {/* Review Text Body */}
                  <div className="relative my-4">
                    <Quote className="w-8 h-8 text-zinc-800 absolute -top-3 -left-2 -z-0 pointer-events-none" />
                    <p className="text-zinc-200 text-base sm:text-lg leading-relaxed font-normal relative z-10 pl-2 italic">
                      "{filteredReviews[currentIndex].reviewText}"
                    </p>
                  </div>

                  {/* Card Bottom Bar - Helpful Counter */}
                  <div className="pt-4 mt-6 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleHelpful(filteredReviews[currentIndex].id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${
                          filteredReviews[currentIndex].userLiked
                            ? 'bg-red-950 text-red-300 border-red-500'
                            : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                        }`}
                      >
                        <ThumbsUp className={`w-3.5 h-3.5 ${filteredReviews[currentIndex].userLiked ? 'text-red-400 fill-red-400' : ''}`} />
                        <span>Helpful ({filteredReviews[currentIndex].helpfulCount})</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1 text-zinc-500 font-medium">
                      <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Verified Cyberjaya Visit</span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {filteredReviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-red-600' : 'w-2 bg-zinc-800 hover:bg-zinc-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        )}

      </div>

      {/* Write Review Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>Google Diner Feedback</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white font-jp-serif">
                  Write Your Review
                </h3>
                <p className="text-xs text-zinc-400">
                  Share your Nikuya Shomin dining experience with Cyberjaya food lovers.
                </p>
              </div>

              {isSubmitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-extrabold text-white">Thank You!</h4>
                  <p className="text-xs text-zinc-300">Your Google Review has been published to our live feedback wall.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReviewSubmit} className="space-y-4">
                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 uppercase mb-2">Overall Rating</label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setNewRating(s)}
                          className="p-1 transition-transform hover:scale-110 cursor-pointer"
                        >
                          <Star className={`w-7 h-7 ${s <= newRating ? 'fill-amber-400 text-amber-400' : 'text-zinc-700'}`} />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-amber-300 ml-2 font-mono">{newRating}.0 / 5.0</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Faris"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-400 mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="e.g. Cyberjaya"
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">Favorite Dish / Highlight</label>
                    <input
                      type="text"
                      placeholder="e.g. Wagyu Yakiniku & Collagen Bone Broth"
                      value={newDish}
                      onChange={(e) => setNewDish(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 mb-1">Your Dining Review</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="How was the meat freshness, broth flavor, private booth ambiance, and service?"
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow-xl shadow-red-950/80 border border-red-500 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publish Review</span>
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
