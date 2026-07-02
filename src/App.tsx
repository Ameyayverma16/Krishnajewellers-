import React, { useState, useEffect, useRef } from 'react';
import { 
  Crown, Sparkles, Heart, Gem, CircleDot, Link as LinkIcon, Compass, Gift, Clock, 
  MapPin, Phone, Instagram, Facebook, Check, CheckCircle2, Calculator, TrendingUp, 
  Send, ChevronRight, Star, Menu, X, ArrowUp, Moon, Sun, ShieldCheck, Award, MessageSquare 
} from 'lucide-react';

// Components
import GoldRateCalculator from './components/GoldRateCalculator';
import CustomJewelleryPlanner from './components/CustomJewelleryPlanner';
import ProductCatalog from './components/ProductCatalog';
import EnquiryModal from './components/EnquiryModal';
import TestimonialsSection from './components/TestimonialsSection';

// Data & Types
import { INITIAL_PRODUCTS, CATEGORIES, INITIAL_TESTIMONIALS } from './data';
import { Product, GoldRate } from './types';

export default function App() {
  // Theme & UI States
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Core Store Logic
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  // Moga Gold Rates (BIS Hallmarked, BIS 916)
  const [rates] = useState<GoldRate>({
    gold24k: 7650, // per gram in INR
    gold22k: 7015, // per gram in INR
    silver: 92,     // per gram in INR
    lastUpdated: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + " 10:00 AM"
  });

  // Custom Cursor Coordinate State
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  // Form States for contact form
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  useEffect(() => {
    // Hide loader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    // Scroll progress & back-to-top handler
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrolled / height) * 100;
      setScrollProgress(progress);
      setShowScrollTop(scrolled > 500);
    };

    // Cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const openEnquiryModal = (product: Product | null = null) => {
    setEnquiryProduct(product);
    setIsEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setEnquiryProduct(null);
    setIsEnquiryModalOpen(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) {
      alert("Name and Phone number are required.");
      return;
    }

    const enquiries = JSON.parse(localStorage.getItem('general_contact') || '[]');
    enquiries.push({
      name: contactName,
      phone: contactPhone,
      email: contactEmail,
      message: contactMsg,
      date: new Date().toLocaleDateString('en-IN')
    });
    localStorage.setItem('general_contact', JSON.stringify(enquiries));
    setContactSubmitted(true);
  };

  const handleWhatsAppGeneral = () => {
    const text = `Hello Krishna Jewellers Moga,\nI am visiting your website and would like to coordinate a showroom visit or schedule an appointment to explore your bridal collection.`;
    window.open(`https://wa.me/919877424768?text=${encodeURIComponent(text)}`, '_blank');
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'Crown': return <Crown className="w-5 h-5 text-gold-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-gold-400" />;
      case 'Heart': return <Heart className="w-5 h-5 text-gold-400" />;
      case 'Gem': return <Gem className="w-5 h-5 text-gold-400" />;
      case 'CircleDot': return <CircleDot className="w-5 h-5 text-gold-400" />;
      case 'Link': return <LinkIcon className="w-5 h-5 text-gold-400" />;
      case 'Compass': return <Compass className="w-5 h-5 text-gold-400" />;
      case 'Gift': return <Gift className="w-5 h-5 text-gold-400" />;
      default: return <Sparkles className="w-5 h-5 text-gold-400" />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${isDarkMode ? 'bg-luxury-black text-white' : 'bg-cream text-zinc-900'}`}>
      
      {/* 1. LUXURY LOADING SPLASH */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-luxury-black flex flex-col items-center justify-center space-y-4">
          <div className="relative flex flex-col items-center">
            {/* Draw animated ring */}
            <div className="w-16 h-16 rounded-full border-2 border-t-gold-400 border-r-gold-300 border-b-gold-200 border-l-transparent animate-spin mb-4"></div>
            <h1 className="font-display tracking-[0.25em] text-gold-400 text-lg uppercase font-semibold">
              KRISHNA JEWELLERS MOGA
            </h1>
            <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mt-1">Since 1999</p>
          </div>
        </div>
      )}

      {/* 2. CUSTOM TRAILING CURSOR */}
      <div 
        className={`fixed pointer-events-none z-50 rounded-full border border-gold-400 transition-transform duration-75 ease-out hidden md:block -translate-x-1/2 -translate-y-1/2 ${
          isHovered ? 'w-10 h-10 bg-gold-400/10 scale-125 border-gold-300' : 'w-6 h-6'
        }`}
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* 3. SCROLL PROGRESS BAR */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 z-[60] transition-all"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 4. FLOATING ACTION PANEL */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Floating Call Button */}
        <a 
          href="tel:+919877424768"
          title="Call Now"
          className="w-12 h-12 rounded-full bg-gold-400 text-luxury-black hover:bg-gold-300 shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <Phone className="w-5 h-5 stroke-[2.5]" />
        </a>

        {/* Floating WhatsApp Button */}
        <button 
          onClick={handleWhatsAppGeneral}
          title="Inquire via WhatsApp"
          className="w-12 h-12 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
        </button>

        {/* Floating Instagram Button */}
        <a 
          href="https://instagram.com/krishna.jewellers.moga_" 
          target="_blank" 
          rel="noopener noreferrer"
          title="Instagram"
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <Instagram className="w-5 h-5" />
        </a>

        {/* Floating Facebook Button */}
        <a 
          href="https://facebook.com/krishna.jewellers.moga" 
          target="_blank" 
          rel="noopener noreferrer"
          title="Facebook"
          className="w-12 h-12 rounded-full bg-blue-600 text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        >
          <Facebook className="w-5 h-5" />
        </a>

        {/* Scroll To Top */}
        {showScrollTop && (
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 rounded-full bg-zinc-900 border border-gold-400/20 hover:border-gold-400 text-gold-400 shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 5. STICKY NAVIGATION */}
      <nav className={`sticky top-0 z-40 transition-all ${isDarkMode ? 'bg-luxury-black/80' : 'bg-cream/90'} border-b border-gold-400/10 backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <a 
              href="#" 
              className="flex flex-col focus:outline-none"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className="font-display tracking-[0.18em] text-gold-400 text-lg font-bold leading-none uppercase">
                KRISHNA JEWELLERS
              </span>
              <span className="text-[10px] text-zinc-500 tracking-[0.35em] uppercase font-mono mt-1">MOGA • ESTD 1999</span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8 text-xs font-semibold uppercase tracking-widest text-zinc-400">
              <a href="#about" className="hover:text-gold-400 transition-colors">About Us</a>
              <a href="#categories" className="hover:text-gold-400 transition-colors">Collections</a>
              <a href="#product-catalog" className="hover:text-gold-400 transition-colors">Catalog</a>
              <a href="#custom-design" className="hover:text-gold-400 transition-colors">Bespoke Design</a>
              <a href="#gold-calculator" className="hover:text-gold-400 transition-colors">Gold Rate Calculator</a>
              <a href="#testimonials" className="hover:text-gold-400 transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a>
            </div>

            {/* Controls (Theme Toggle & Menu) */}
            <div className="flex items-center gap-4">
              {/* Theme Toggle */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2.5 rounded-full border transition-all ${
                  isDarkMode 
                    ? 'border-zinc-800 text-gold-400 hover:border-gold-400 bg-zinc-950/50' 
                    : 'border-zinc-200 text-gold-600 hover:border-gold-600 bg-zinc-100'
                }`}
                title={isDarkMode ? 'Switch to Cream Theme' : 'Switch to Dark Theme'}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Call to Action Button */}
              <button 
                onClick={() => openEnquiryModal(null)}
                className="hidden md:block bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold text-[10px] tracking-wider uppercase py-2.5 px-5 rounded-lg transition-all"
              >
                Book Consultation
              </button>

              {/* Mobile menu Toggle */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-zinc-400 hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gold-400/10 bg-luxury-black/95 px-4 pt-4 pb-6 space-y-3.5 flex flex-col text-sm uppercase tracking-widest font-semibold text-zinc-300 animate-fade-in">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">About Us</a>
            <a href="#categories" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">Collections</a>
            <a href="#product-catalog" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">Catalog</a>
            <a href="#custom-design" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">Bespoke Design</a>
            <a href="#gold-calculator" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">Gold Rate Calculator</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 border-b border-zinc-900">Reviews</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold-400 py-1 pb-2">Contact</a>
            
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                openEnquiryModal(null);
              }}
              className="w-full bg-gold-400 text-luxury-black font-extrabold py-3 rounded-lg text-xs tracking-wider"
            >
              Book Consultation
            </button>
          </div>
        )}
      </nav>

      {/* 6. HERO BANNER */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-zinc-950 py-20">
        {/* Ambient Darkened Hero Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_jewelry_1782993009698.jpg" 
            alt="Premium Bridal Choker Set Backdrop" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 object-center"
          />
          {/* Custom Golden overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-zinc-950/40"></div>
          <div className="absolute inset-0 bg-radial-gradient(circle, transparent 20%, #0b0b0b 90%)"></div>
        </div>

        {/* Animated Gold Particles Floating layer */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => {
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const delay = Math.random() * 6;
            const duration = Math.random() * 6 + 6;
            return (
              <div 
                key={i} 
                className="particle"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${left}%`,
                  bottom: '-5%',
                  animationDelay: `${delay}s`,
                  animationDuration: `${duration}s`
                }}
              />
            );
          })}
        </div>

        {/* Hero Content Panel */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 text-center space-y-6">
          <span className="text-xs tracking-[0.3em] text-gold-400 font-extrabold uppercase bg-gold-400/10 border border-gold-400/20 px-3.5 py-1.5 rounded-full inline-flex items-center gap-2">
            <Crown className="w-4 h-4 animate-pulse" />
            BIS HALLMARK PURE GOLD & SILVER
          </span>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white font-medium tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Timeless Jewellery <br />
            <span className="gold-text">Crafted Since 1999</span>
          </h2>

          <p className="text-zinc-300 text-sm sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            Discover Premium Gold, Silver & Custom Jewellery Designed To Celebrate Every Special Moment. Handcarved in Moga with trust, authenticity, and generational artistry.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <a 
              href="#product-catalog" 
              className="bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3.5 px-8 rounded-lg text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-gold-400/15"
            >
              Explore Collection
            </a>
            <a 
              href="tel:+919877424768" 
              className="border border-gold-400/30 hover:border-gold-400 text-white font-bold py-3.5 px-8 rounded-lg text-xs uppercase tracking-widest bg-zinc-950/40 backdrop-blur-sm transition-all duration-300"
            >
              Call Now
            </a>
            <button 
              onClick={handleWhatsAppGeneral}
              className="bg-emerald-600/90 hover:bg-emerald-600 text-white font-bold py-3.5 px-8 rounded-lg text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
            >
              WhatsApp Us
            </button>
            <a 
              href="#store-directions" 
              className="text-zinc-400 hover:text-gold-400 font-bold py-3.5 px-4 text-xs uppercase tracking-widest transition-all flex items-center gap-1.5"
            >
              Visit Store <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. ABOUT THE STORE & BRAND STORY */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Media Collage */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gold-400 rounded-2xl blur-2xl opacity-10 group-hover:opacity-15 transition-opacity pointer-events-none"></div>
            <div className="relative border-2 border-gold-400/10 p-2.5 rounded-2xl">
              <img 
                src="/src/assets/images/bridal_necklace_1782993038139.jpg" 
                alt="Krishna Jewellers Showroom Gold Ornament Collection" 
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover rounded-xl"
              />
              {/* Overlapping badge */}
              <div className="absolute -bottom-6 -right-6 bg-zinc-950 border border-gold-400/30 rounded-xl p-5 shadow-2xl max-w-[200px] text-center hidden sm:block">
                <span className="font-display text-4xl text-gold-400 font-extrabold block mb-0.5">25+</span>
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">Years of Trust & Quality in Moga</span>
              </div>
            </div>
          </div>

          {/* Right Brand Description */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-extrabold font-accent">Established in Punjab</span>
            <h3 className="font-display text-3xl md:text-4xl text-white font-medium">
              Serving Moga Since 1999 <br />
              With Genuine Hallmark Ornaments
            </h3>
            
            <p className="text-zinc-400 text-sm leading-relaxed">
              For more than two decades, <strong className="text-zinc-200">Krishna Jewellers Moga</strong> has been synonymous with pure gold, sparkling diamonds, and genuine hallmark silver jewellery. Under the leadership of our owner, we have preserved traditional Punjabi artistry while bringing avant-garde Italian and Turkish lightweight designs to our community.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gold-400/5">
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center mt-1 shrink-0"><Check className="w-3.5 h-3.5" /></div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">100% Certified Hallmark</h4>
                  <p className="text-[11px] text-zinc-400">All our gold items bear the BIS 916 hallmarks for verified purity checks.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center mt-1 shrink-0"><Check className="w-3.5 h-3.5" /></div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Wedding Jewelry Specialist</h4>
                  <p className="text-[11px] text-zinc-400">Heirloom Kundan sets, heavy bridal necklaces, and modern lightweight options.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center mt-1 shrink-0"><Check className="w-3.5 h-3.5" /></div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Custom Designing</h4>
                  <p className="text-[11px] text-zinc-400">Bring us any photo or design, and our in-house karigars will craft it perfectly.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center mt-1 shrink-0"><Check className="w-3.5 h-3.5" /></div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Transparent Valuations</h4>
                  <p className="text-[11px] text-zinc-400">Transparent billing reflecting daily bullion rates with direct carat testing.</p>
                </div>
              </div>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gold-400/10">
              <div className="bg-zinc-950/60 p-4 border border-gold-400/10 rounded-xl text-center">
                <p className="font-display text-2xl font-bold text-gold-400">25+</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1 font-semibold">Years Experience</p>
              </div>
              <div className="bg-zinc-950/60 p-4 border border-gold-400/10 rounded-xl text-center">
                <p className="font-display text-2xl font-bold text-gold-400">1000+</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1 font-semibold">Happy Customers</p>
              </div>
              <div className="bg-zinc-950/60 p-4 border border-gold-400/10 rounded-xl text-center">
                <p className="font-display text-2xl font-bold text-gold-400">500+</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1 font-semibold">Custom Designs</p>
              </div>
              <div className="bg-zinc-950/60 p-4 border border-gold-400/10 rounded-xl text-center">
                <p className="font-display text-2xl font-bold text-gold-400">100%</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-500 mt-1 font-semibold">BIS Hallmarked</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 8. CATEGORIES SECTION */}
      <section id="categories" className="py-20 bg-zinc-950/40 border-t border-b border-gold-400/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2 block">Curated Categories</span>
            <h3 className="font-display text-3xl md:text-4xl text-white font-medium">Bespoke Jewelry Silhouettes</h3>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto mt-2">
              Browse through our traditional and modern collections designed to celebrate every special moment.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <a
                href="#product-catalog"
                key={cat.id}
                className="group relative h-72 rounded-xl overflow-hidden border border-gold-400/10 hover:border-gold-400/30 transition-all duration-300 flex flex-col justify-end p-5 cursor-pointer shadow-lg"
              >
                {/* Background image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-transparent"></div>
                </div>

                {/* Info */}
                <div className="relative z-10 space-y-1.5">
                  <div className="w-8 h-8 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center">
                    {getIcon(cat.iconName)}
                  </div>
                  <h4 className="font-display text-base text-white font-semibold group-hover:text-gold-400 transition-colors">
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-zinc-400 leading-normal line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REAL TIME GOLD PRICE ESTIMATOR */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2 block">Transparency Index</span>
          <h2 className="font-display text-3xl md:text-4xl text-white font-medium">Moga Bullion Gold Rates</h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto mt-2">
            Calculate estimated retail prices on any specific gold weights matching Indian Jewellers guidelines.
          </p>
        </div>
        
        <GoldRateCalculator rates={rates} />
      </section>

      {/* 10. ACTIVE DIGITAL PRODUCT CATALOG */}
      <section className="py-24 bg-zinc-950/40 border-t border-b border-gold-400/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2 block">Featured Collection</span>
            <h3 className="font-display text-3xl md:text-4xl text-white font-medium">Hallmarked Masterpieces</h3>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto mt-2">
              Explore a curated selection of our highest rated, hand-welded traditional and Italian styles.
            </p>
          </div>

          <ProductCatalog 
            products={INITIAL_PRODUCTS} 
            categories={CATEGORIES} 
            rates={rates} 
            onEnquire={openEnquiryModal} 
          />
        </div>
      </section>

      {/* 11. CUSTOM BESPOKE DESIGNING STUDIO */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CustomJewelleryPlanner rates={rates} />
      </section>

      {/* 12. WHY CHOOSE KRISHNA JEWELLERS */}
      <section className="py-24 bg-zinc-950/40 border-t border-b border-gold-400/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb- block">Our Promise</span>
            <h3 className="font-display text-3xl md:text-4xl text-white font-medium">Why Choose Krishna Jewellers</h3>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto mt-2">
              Building lifelong client families in Moga since 1999 based on trust, certified purities, and outstanding designs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Generational Legacy (Since 1999)</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Trusted for over 25 years as genuine goldsmiths in Punjab. We prioritize relationship longevity above transactions.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">BIS 916 Hallmark Guarantee</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Every gold jewel is hallmarked by Government agencies, and we verify the exact purity in front of you via digital carat tests.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Custom Karigar Crafting</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Enjoy customized bespoke crafting services. Bring us any catalog sketch, and our in-house artisans will materialize it.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <Calculator className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Fair Transparent Making Charges</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Enjoy transparent making charge brackets starting as low as 8% with zero hidden administrative costs or melting deductions.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Exquisite Modern Silhouettes</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We bring together classic Kundan designs alongside highly sought lightweight, laser-cut Italian and Turkish collections.
              </p>
            </div>

            <div className="bg-zinc-950/70 p-6 rounded-xl border border-gold-400/10 hover:border-gold-400/30 transition-all">
              <div className="w-10 h-10 rounded-full bg-gold-400/10 border border-gold-400/20 flex items-center justify-center mb-4 text-gold-400">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Prompt Wedding Deliveries</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                We understand the significance of timelines. Custom bridal sets are meticulously tested and delivered right on or before the promised date.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. TESTIMONIALS Carousel Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TestimonialsSection initialTestimonials={INITIAL_TESTIMONIALS} />
      </section>

      {/* 14. INSTAGRAM GALLERY */}
      <section className="py-24 bg-zinc-950/40 border-t border-b border-gold-400/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2 block">Digital Gallery</span>
            <h3 className="font-display text-3xl md:text-4xl text-white font-medium">Instagram Reels & Chronicles</h3>
            <p className="text-sm text-zinc-400 max-w-xl mx-auto mt-2">
              Follow our primary channel <a href="https://instagram.com/krishna.jewellers.moga_" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">@krishna.jewellers.moga_</a> to view new catalog uploads.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                id: 'ig-1',
                img: '/src/assets/images/turkish_bracelet_1782993024538.jpg',
                likes: '1.2k',
                views: '12.4k',
                caption: 'Handcrafting our signature 22k Gold Turkish filigree bracelets. Perfect heirloom quality.'
              },
              {
                id: 'ig-2',
                img: '/src/assets/images/italian_rings_1782993053185.jpg',
                likes: '890',
                views: '8.1k',
                caption: 'VVS Diamond stacked Italian rings. Modern glamour meets fine Punjabi legacy.'
              },
              {
                id: 'ig-3',
                img: '/src/assets/images/hero_jewelry_1782993009698.jpg',
                likes: '2.5k',
                views: '35k',
                caption: 'Classic royal wedding chokers. BIS 916 Hallmarked Kundan sets for our lovely brides.'
              },
              {
                id: 'ig-4',
                img: '/src/assets/images/bridal_necklace_1782993038139.jpg',
                likes: '1.7k',
                views: '18.3k',
                caption: 'Punjab traditional wedding necklaces with deep ruby details. Crafted in-house.'
              }
            ].map(ig => (
              <a 
                key={ig.id}
                href="https://instagram.com/krishna.jewellers.moga_"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-zinc-900 flex flex-col justify-end p-4 cursor-pointer"
              >
                <img 
                  src={ig.img} 
                  alt="Instagram Reel Card" 
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent"></div>
                <div className="absolute top-3 right-3 bg-luxury-black/70 backdrop-blur-xs px-2 py-1 rounded text-[10px] font-bold text-gold-400 border border-gold-400/20">
                  REEL
                </div>
                
                <div className="relative z-10 space-y-1">
                  <p className="text-[11px] text-zinc-300 font-sans leading-relaxed line-clamp-2 italic">
                    "{ig.caption}"
                  </p>
                  <div className="flex items-center gap-3 text-[10px] text-gold-400 font-semibold font-mono pt-1">
                    <span>❤️ {ig.likes}</span>
                    <span>👁️ {ig.views}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 15. EMBEDDED GOOGLE MAP & STORE LOCATOR */}
      <section id="store-directions" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block">Store Location</span>
            <h3 className="font-display text-3xl text-white font-medium">Visit Our Showroom Today</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We look forward to welcoming you into our luxurious air-conditioned showroom located in Moga, Punjab. Discover physical designs, experience direct weight carat testing, and discuss wedding requirements over a hot cup of Punjabi chai.
            </p>

            <div className="bg-zinc-900/60 p-5 rounded-xl border border-zinc-800 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-white">Showroom Address</h4>
                  <p className="text-zinc-400 mt-1">
                    Gali Number 4, Krishna Nagar <br />
                    Moga – 142001, Punjab, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-white">Business Hours</h4>
                  <p className="text-zinc-400 mt-1">
                    Monday – Saturday: 10:00 AM – 8:00 PM <br />
                    Sunday: Closed (Available for emergency wedding appointments)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a 
                href="https://maps.google.com/?q=Gali+Number+4,+Krishna+Nagar,+Moga+142001" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold text-xs uppercase tracking-wider py-3 px-6 rounded-lg transition-all"
              >
                Open in Maps
              </a>
              <a 
                href="tel:+919877424768"
                className="border border-zinc-850 bg-zinc-900 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-lg transition-all"
              >
                Call for Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 h-[400px] rounded-2xl overflow-hidden border border-gold-400/20 shadow-2xl relative">
            {/* Real responsive Google Maps Embed iframe with custom luxury dark feel filter */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13689.475459385617!2d75.16104449999999!3d30.806297349999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919fc77028f8fdb%3A0x8cf6b429188e73be!2sKrishna%20Nagar%2C%20Moga%2C%20Punjab%20142001!5e0!3m2!1sen!2sin!4v1782994021239!5m2!1sen!2sin" 
              className="w-full h-full border-0 filter invert-[0.9] hue-rotate-[180deg] saturate-[0.8] opacity-90" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* 16. CONTACT SECTION (GLASSMORPHISM ENQUIRY FORM) */}
      <section id="contact" className="py-24 bg-gradient-to-t from-zinc-950 to-luxury-black relative border-t border-gold-400/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="glassmorphism p-8 md:p-12 rounded-2xl relative shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-2xl pointer-events-none"></div>

            <div className="text-center mb-8 border-b border-gold-400/10 pb-6">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-extrabold flex items-center justify-center gap-1.5 mb-1.5">
                <Sparkles className="w-4 h-4 text-gold-400" />
                Artisanal Support Desk
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-white font-medium">Request Quotation & Consultation</h3>
              <p className="text-xs text-zinc-400 mt-2 max-w-md mx-auto leading-relaxed">
                Send us a direct ticket. All requests are answered in-person by our executive showroom manager within Moga business hours.
              </p>
            </div>

            {!contactSubmitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gurpreet Singh"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-zinc-900/80 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full bg-zinc-900/80 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. gurpreet@gmail.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-zinc-900/80 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Inquiry Message</label>
                  <textarea
                    rows={4}
                    placeholder="Let us know what you're looking for (e.g. Gold chain length, wedding ring custom styling, pure gold coin purchase, etc.)"
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    className="w-full bg-zinc-900/80 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs resize-none"
                  />
                </div>

                <div className="pt-4 border-t border-gold-400/10 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3 px-5 rounded-lg text-xs uppercase tracking-wider transition-all"
                  >
                    Send Secure Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppGeneral}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-5 rounded-lg text-xs uppercase tracking-wider transition-all"
                  >
                    WhatsApp Directly
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg text-white font-display font-medium">Ticket Successfully Registered</h4>
                  <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting Krishna Jewellers Moga. We have saved your enquiry ticket locally, and our customer support agent will reach out shortly.
                  </p>
                </div>
                <button
                  onClick={() => setContactSubmitted(false)}
                  className="text-xs text-gold-400 hover:underline"
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 17. REPEATED CTA: VISIT TODAY */}
      <section className="py-16 bg-gold-400 text-luxury-black text-center space-y-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-zinc-950/10 rounded-full blur-2xl pointer-events-none"></div>
        
        <h3 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight uppercase">
          Visit Our Showroom Today
        </h3>
        <p className="text-xs uppercase tracking-widest font-extrabold text-luxury-black/80 max-w-xl mx-auto leading-normal">
          experience genuine bis 916 gold purities & customized designs in person. <br />
          Gali Number 4, Krishna Nagar, Moga – 142001, Punjab, India.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <a 
            href="tel:+919877424768" 
            className="bg-luxury-black hover:bg-zinc-900 text-white font-extrabold text-xs uppercase tracking-widest py-3 px-6 rounded-lg transition-all"
          >
            Call +91 9877424768
          </a>
          <a 
            href="https://maps.google.com/?q=Gali+Number+4,+Krishna+Nagar,+Moga+142001" 
            target="_blank" 
            rel="noopener noreferrer"
            className="border-2 border-luxury-black text-luxury-black hover:bg-luxury-black hover:text-white font-extrabold text-xs uppercase tracking-widest py-3 px-6 rounded-lg transition-all"
          >
            Get Directions
          </a>
        </div>
      </section>

      {/* 18. FOOTER SECTION */}
      <footer className="bg-zinc-950 text-zinc-400 text-xs border-t border-gold-400/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <h4 className="font-display tracking-widest text-gold-400 text-base font-bold uppercase">
              KRISHNA JEWELLERS MOGA
            </h4>
            <p className="leading-relaxed">
              Crafting Trust, Elegance & Timeless Gold, Silver and Custom-Designed Bridal Jewellery since 1999 in Moga, Punjab. Hallmarked to BIS 916 standards.
            </p>
            <div className="flex gap-3 text-gold-400">
              <a href="https://instagram.com/krishna.jewellers.moga_" target="_blank" rel="noopener noreferrer" className="hover:text-white"><Instagram className="w-5 h-5" /></a>
              <a href="https://facebook.com/krishna.jewellers.moga" target="_blank" rel="noopener noreferrer" className="hover:text-white"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Quick Links</h4>
            <ul className="space-y-2 font-semibold">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Brand Story</a></li>
              <li><a href="#categories" className="hover:text-gold-400 transition-colors">Curated Collections</a></li>
              <li><a href="#custom-design" className="hover:text-gold-400 transition-colors">Bespoke Design Suite</a></li>
              <li><a href="#gold-calculator" className="hover:text-gold-400 transition-colors">Live Moga Gold Rate</a></li>
              <li><a href="#testimonials" className="hover:text-gold-400 transition-colors">Customer Reviews</a></li>
            </ul>
          </div>

          {/* Col 3: Collections */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Showroom Collections</h4>
            <ul className="space-y-2 font-medium">
              <li><a href="#product-catalog" className="hover:text-gold-400">22k Bridal Collections</a></li>
              <li><a href="#product-catalog" className="hover:text-gold-400">Traditional Kundan Chokers</a></li>
              <li><a href="#product-catalog" className="hover:text-gold-400">Lightweight Turkish Gold</a></li>
              <li><a href="#product-catalog" className="hover:text-gold-400">Italian VVS Diamond Bands</a></li>
              <li><a href="#product-catalog" className="hover:text-gold-400">92.5 Sterling Pooja Sets</a></li>
              <li><a href="#product-catalog" className="hover:text-gold-400">Punjab Heritage Ornaments</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-white font-bold">Showroom Desk</h4>
            <address className="not-italic space-y-2.5">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                <span>
                  Gali Number 4, Krishna Nagar <br />
                  Moga – 142001, Punjab, India
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="space-y-1 block">
                  <a href="tel:+919877424768" className="hover:text-white block">+91 9877424768</a>
                  <a href="tel:+917973764964" className="hover:text-white block">+91 7973764964</a>
                  <a href="tel:+919814178900" className="hover:text-white block">+91 9814178900</a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
              </p>
            </address>
          </div>

        </div>

        {/* Footer Sub-bar */}
        <div className="border-t border-gold-400/5 py-6 bg-zinc-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-500">
            <p>© 1999–2026 Krishna Jewellers Moga. All Rights Reserved. Hallmarked & Certified.</p>
            <div className="flex gap-4 font-semibold">
              <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 19. INTEGRATED GLOBAL CONSULTATION MODAL */}
      <EnquiryModal 
        product={enquiryProduct} 
        isOpen={isEnquiryModalOpen} 
        onClose={closeEnquiryModal} 
      />

    </div>
  );
}
