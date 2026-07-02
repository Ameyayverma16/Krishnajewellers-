import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Plus, ArrowLeft, ArrowRight, UserCheck } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsSectionProps {
  initialTestimonials: Testimonial[];
}

export default function TestimonialsSection({ initialTestimonials }: TestimonialsSectionProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Form fields
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [location, setLocation] = useState('Moga');

  useEffect(() => {
    // Load persisted reviews
    const stored = localStorage.getItem('testimonials');
    if (stored) {
      setTestimonials(JSON.parse(stored));
    } else {
      setTestimonials(initialTestimonials);
    }
  }, [initialTestimonials]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) {
      alert("Name and Review content are required.");
      return;
    }

    const newTestimonial: Testimonial = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      text,
      location: location || 'Moga',
      date: new Date().toLocaleDateString('en-IN')
    };

    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('testimonials', JSON.stringify(updated));
    
    // Reset form
    setName('');
    setText('');
    setRating(5);
    setLocation('Moga');
    setShowAddForm(false);
    setCurrentIndex(0); // Focus on the new review
  };

  return (
    <div id="testimonials" className="space-y-10">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gold-400/10 pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block mb-2">Trusted Legacy</span>
          <h3 className="font-display text-2xl lg:text-3xl text-white font-medium">Stories of Trusted Artistry</h3>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gold-400/10 hover:bg-gold-400 text-gold-400 hover:text-luxury-black font-semibold border border-gold-400/20 px-4 py-2 rounded-lg text-xs tracking-wider uppercase transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? 'View Reviews' : 'Write a Review'}
        </button>
      </div>

      {!showAddForm ? (
        /* Carousel Display */
        <div className="relative max-w-4xl mx-auto py-4">
          {testimonials.length > 0 && (
            <div className="bg-zinc-950/60 border border-gold-400/10 rounded-2xl p-6 md:p-10 relative overflow-hidden backdrop-blur-md shadow-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="flex items-center gap-1 text-gold-400 mb-6">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-400" />
                ))}
              </div>

              <blockquote className="font-serif text-lg md:text-xl text-zinc-200 italic leading-relaxed mb-6">
                "{testimonials[currentIndex].text}"
              </blockquote>

              <div className="flex justify-between items-end">
                <div>
                  <cite className="font-display text-white font-semibold not-italic block text-base">
                    {testimonials[currentIndex].name}
                  </cite>
                  <span className="text-xs text-zinc-500 font-accent mt-0.5 block">
                    Verified Customer • {testimonials[currentIndex].location} ({testimonials[currentIndex].date})
                  </span>
                </div>
                
                {/* Carousel Controls */}
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-gold-400 flex items-center justify-center transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-9 h-9 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-gold-400 flex items-center justify-center transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Write Review Form */
        <div className="bg-zinc-950/60 border border-gold-400/10 rounded-2xl p-6 md:p-8 max-w-xl mx-auto backdrop-blur-md shadow-xl animate-fade-in">
          <h4 className="font-display text-xl text-white font-semibold mb-4 flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-gold-400" />
            Share Your Experience
          </h4>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sardar Gurmukh Singh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Location (City/District)</label>
                <input
                  type="text"
                  placeholder="e.g. Moga / Dharamkot"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="text-zinc-600 hover:text-gold-400 transition-all"
                  >
                    <Star className={`w-6 h-6 ${rating >= star ? 'text-gold-400 fill-gold-400' : ''}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Your Review *</label>
              <textarea
                rows={4}
                required
                placeholder="What did you think of our genuine craftsmanship, biscuit quality, or gold prices?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3 px-5 rounded-lg text-xs transition-all uppercase tracking-wider"
            >
              Submit & Feature Review
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
