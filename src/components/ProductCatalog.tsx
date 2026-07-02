import React, { useState } from 'react';
import { Search, Sparkles, Filter, ShieldCheck, Heart, Share2, CornerDownRight, ArrowRight, X, Phone, ShoppingBag, Eye } from 'lucide-react';
import { Product, Category, GoldRate } from '../types';

interface ProductCatalogProps {
  products: Product[];
  categories: Category[];
  rates: GoldRate;
  onEnquire: (product: Product) => void;
}

export default function ProductCatalog({ products, categories, rates, onEnquire }: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [showTryOn, setShowTryOn] = useState(false);
  const [tryOnModel, setTryOnModel] = useState<'neck' | 'hand' | 'wrist'>('neck');
  const [tryOnOffset, setTryOnOffset] = useState({ x: 0, y: 0, scale: 100 });
  const [favorites, setFavorites] = useState<string[]>([]);

  // Toggle Favorite
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  // Filter Categories
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate live price based on current bullion rates
  const getCalculatedPrice = (p: Product) => {
    let rate = rates.gold22k;
    if (p.metalType === 'Gold') {
      rate = p.purity === '18K' ? rates.gold24k * 0.75 : rates.gold22k;
    } else if (p.metalType === 'Turkish Gold') {
      rate = rates.gold22k * 1.05; // Turkish Gold has a premium craft rate
    } else if (p.metalType === 'Italian Gold') {
      rate = rates.gold24k * 0.78; // Italian Gold has a fine premium rate
    } else if (p.metalType === 'Silver') {
      rate = rates.silver;
    } else if (p.metalType === 'Platinum') {
      rate = rates.gold24k * 0.6;
    }
    
    const rawMetalValue = p.weightGrams * rate;
    const makingPct = p.isCustomizable ? 12 : 8; // 12% for custom, 8% standard
    const makingCharges = (rawMetalValue * makingPct) / 100;
    const subtotal = rawMetalValue + makingCharges;
    const gst = subtotal * 0.03; // 3% GST
    return Math.round(subtotal + gst);
  };

  const handleShare = (p: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: p.name,
        text: `Discover this gorgeous ${p.name} from Krishna Jewellers Moga!`,
        url: window.location.href,
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(`${window.location.origin}#product-${p.id}`);
      alert("Product link copied to clipboard!");
    }
  };

  const triggerDirectWhatsApp = (p: Product) => {
    const price = getCalculatedPrice(p);
    const text = `Hello Krishna Jewellers Moga,\nI would like to enquire about the following piece shown on your website:\n\n*Product*: ${p.name}\n*Category*: ${p.category}\n*Purity*: ${p.purity} ${p.metalType}\n*Weight*: ~${p.weightGrams}g\n*Live Estimated Valuation*: ₹${price.toLocaleString('en-IN')}\n\nCould you please let me know if this piece is ready in-store or if I can order a customized size?`;
    window.open(`https://wa.me/919877424768?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Virtual Try On background model images
  const modelImages = {
    neck: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600', // Female model face & neck
    hand: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600', // Female holding hands / fingers
    wrist: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'  // Wrist with soft aesthetic light
  };

  return (
    <div id="product-catalog" className="space-y-12 py-4">
      
      {/* Filters and Search Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-zinc-950/60 p-5 rounded-2xl border border-zinc-900/80 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`py-2 px-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
              selectedCategory === 'All'
                ? 'bg-gold-400 text-luxury-black font-extrabold shadow-lg shadow-gold-400/15'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-gold-400/30 hover:text-white'
            }`}
          >
            All Collections
          </button>
          
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`py-2 px-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                selectedCategory === cat.name
                  ? 'bg-gold-400 text-luxury-black font-extrabold shadow-lg shadow-gold-400/15'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-gold-400/30 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <input
            type="text"
            placeholder="Search necklaces, chains, rings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 text-white rounded-full pl-11 pr-5 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs tracking-wider"
          />
          <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Grid of Products */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-zinc-950/20 border border-zinc-900 rounded-xl">
          <p className="text-zinc-500 text-sm">No exquisite designs found matching your search. Try adjusting the filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => {
            const price = getCalculatedPrice(p);
            const isFav = favorites.includes(p.id);

            return (
              <div
                key={p.id}
                onClick={() => setActiveProduct(p)}
                className="group cursor-pointer bg-zinc-950/40 border border-gold-400/10 rounded-xl overflow-hidden hover:border-gold-400/30 transition-all duration-300 flex flex-col justify-between hover:translate-y-[-4px] relative"
              >
                {/* Image Showcase */}
                <div className="relative aspect-square overflow-hidden bg-zinc-900/60 border-b border-gold-400/5">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Floating badgelines */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    <span className="bg-luxury-black/80 backdrop-blur-sm border border-gold-400/30 text-gold-400 text-[10px] font-bold font-mono px-2 py-0.5 rounded tracking-wide uppercase shadow">
                      {p.purity} Hallmarked
                    </span>
                    {p.isCustomizable && (
                      <span className="bg-gold-400 text-luxury-black text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase shadow">
                        Custom Size
                      </span>
                    )}
                  </div>

                  {/* Favorite / Share Buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => toggleFavorite(p.id, e)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border backdrop-blur-sm transition-all ${
                        isFav 
                          ? 'bg-rose-500/20 border-rose-500 text-rose-500' 
                          : 'bg-luxury-black/60 border-zinc-850 text-zinc-400 hover:text-white hover:border-gold-400'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => handleShare(p, e)}
                      className="w-7 h-7 rounded-full bg-luxury-black/60 border border-zinc-850 text-zinc-400 hover:text-white hover:border-gold-400 flex items-center justify-center backdrop-blur-sm transition-all"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quick Preview overlay */}
                  <div className="absolute inset-0 bg-luxury-black/60 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-gold-400 text-luxury-black text-[11px] font-extrabold uppercase tracking-widest py-2 px-4 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Eye className="w-4 h-4" />
                      View Details
                    </span>
                  </div>
                </div>

                {/* Information Body */}
                <div className="p-4 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold-300 font-medium font-accent block mb-1">
                      {p.category}
                    </span>
                    <h4 className="font-display text-base text-white font-medium group-hover:text-gold-400 transition-colors line-clamp-1 mb-1">
                      {p.name}
                    </h4>
                    <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-3">
                      {p.description}
                    </p>
                  </div>

                  <div className="border-t border-zinc-900/80 pt-3 flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-[10px] text-zinc-500 block uppercase font-mono tracking-wider">Estimated Price</span>
                      <span className="text-gold-400 font-accent font-bold text-sm">
                        ₹{price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-500 block uppercase font-mono tracking-wider">Weight</span>
                      <span className="text-zinc-300 text-xs font-semibold font-mono">
                        {p.weightGrams}g
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Details & Try On Drawer Modal */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/85 backdrop-blur-md animate-fade-in">
          <div className="bg-zinc-950 border border-gold-400/20 rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col lg:flex-row">
            
            {/* Exit button */}
            <button
              onClick={() => {
                setActiveProduct(null);
                setShowTryOn(false);
              }}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-luxury-black/80 border border-zinc-800 hover:border-gold-400 text-zinc-400 hover:text-white flex items-center justify-center transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image Section / Virtual Try On Workspace */}
            <div className="w-full lg:w-1/2 p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-900 relative bg-zinc-950/50 min-h-[300px]">
              
              {!showTryOn ? (
                /* Standard Image Display */
                <div className="relative aspect-square max-w-[380px] mx-auto rounded-xl overflow-hidden bg-zinc-900 border border-zinc-850">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => {
                      setShowTryOn(true);
                      // Auto-select model type based on product category
                      if (activeProduct.category.toLowerCase().includes('ring')) {
                        setTryOnModel('hand');
                      } else if (activeProduct.category.toLowerCase().includes('bracelet') || activeProduct.category.toLowerCase().includes('bangle')) {
                        setTryOnModel('wrist');
                      } else {
                        setTryOnModel('neck');
                      }
                    }}
                    className="absolute bottom-4 left-4 right-4 bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold text-[11px] uppercase tracking-widest py-2.5 px-4 rounded-lg flex items-center justify-center gap-1.5 shadow-xl transition-all"
                  >
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    Interactive Try-On Simulation
                  </button>
                </div>
              ) : (
                /* Virtual Try-on Sandbox */
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">Try-On Simulation</span>
                    <button
                      onClick={() => setShowTryOn(false)}
                      className="text-xs text-zinc-500 hover:text-zinc-300 underline"
                    >
                      Show Product Image
                    </button>
                  </div>

                  <div className="relative aspect-square max-w-[380px] mx-auto rounded-xl overflow-hidden bg-zinc-900 border border-gold-400/30 shadow-inner flex items-center justify-center">
                    
                    {/* Model Underlay */}
                    <img
                      src={modelImages[tryOnModel]}
                      alt="Try-on Model"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />

                    {/* Jewelry Overlay layer */}
                    <div
                      className="absolute pointer-events-auto cursor-move transition-transform"
                      style={{
                        transform: `translate(${tryOnOffset.x}px, ${tryOnOffset.y}px) scale(${tryOnOffset.scale / 100})`,
                        width: activeProduct.category.toLowerCase().includes('ring') ? '50px' : '150px'
                      }}
                    >
                      <img
                        src={activeProduct.image}
                        alt="Jewelry Asset Overlay"
                        referrerPolicy="no-referrer"
                        className="w-full object-contain filter drop-shadow-[0_4px_8px_rgba(212,175,55,0.6)] mix-blend-multiply"
                      />
                    </div>

                    {/* Simulation Guide lines */}
                    <p className="absolute bottom-3 left-3 right-3 text-center text-[10px] text-white/90 bg-luxury-black/75 backdrop-blur-xs py-1 px-2 rounded font-sans leading-none">
                      Drag, or use sliders below to size and fit on model
                    </p>
                  </div>

                  {/* Try-on Controls */}
                  <div className="space-y-2 max-w-[380px] mx-auto bg-zinc-900/60 p-3 rounded-lg border border-zinc-800">
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>Model Silhouette</span>
                      <div className="flex gap-1.5">
                        {(['neck', 'hand', 'wrist'] as const).map(m => (
                          <button
                            key={m}
                            onClick={() => setTryOnModel(m)}
                            className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold ${
                              tryOnModel === m ? 'bg-gold-400 text-luxury-black' : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-zinc-500">
                        <span>Jewellery Scale</span>
                        <span>{tryOnOffset.scale}%</span>
                      </div>
                      <input
                        type="range"
                        min="30"
                        max="180"
                        value={tryOnOffset.scale}
                        onChange={(e) => setTryOnOffset(prev => ({ ...prev, scale: parseInt(e.target.value) }))}
                        className="w-full accent-gold-400 h-1 bg-zinc-800 rounded appearance-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => setTryOnOffset({ x: tryOnOffset.x - 10, y: tryOnOffset.y, scale: tryOnOffset.scale })}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] py-1 rounded"
                      >
                        ← Move Left
                      </button>
                      <button
                        onClick={() => setTryOnOffset({ x: tryOnOffset.x + 10, y: tryOnOffset.y, scale: tryOnOffset.scale })}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] py-1 rounded"
                      >
                        Move Right →
                      </button>
                      <button
                        onClick={() => setTryOnOffset({ x: tryOnOffset.x, y: tryOnOffset.y - 10, scale: tryOnOffset.scale })}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] py-1 rounded col-span-2"
                      >
                        ↑ Move Up
                      </button>
                      <button
                        onClick={() => setTryOnOffset({ x: tryOnOffset.x, y: tryOnOffset.y + 10, scale: tryOnOffset.scale })}
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-[10px] py-1 rounded col-span-2"
                      >
                        ↓ Move Down
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Information Panel */}
            <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2 block">
                  {activeProduct.category}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-white font-medium mb-3">
                  {activeProduct.name}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {activeProduct.description}
                </p>

                {/* Technical Specifications */}
                <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800 mb-6 space-y-3">
                  <h4 className="text-xs font-bold text-gold-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-gold-400" />
                    Purity & Material Ledger
                  </h4>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-sans">
                    <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                      <span className="text-zinc-500">Metal Composition</span>
                      <span className="text-white font-semibold">{activeProduct.metalType}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                      <span className="text-zinc-500">Purity Grade</span>
                      <span className="text-white font-semibold">{activeProduct.purity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Approx. Net Weight</span>
                      <span className="text-white font-mono font-semibold">{activeProduct.weightGrams}g</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Hallmark License</span>
                      <span className="text-gold-400 font-semibold">BIS Hallmark Certified</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline justify-between mb-6">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono block">Estimated Showroom Cost</span>
                    <span className="text-2xl font-accent font-bold text-gold-400">
                      ₹{getCalculatedPrice(activeProduct).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-[10px] text-zinc-500 text-right leading-tight max-w-[180px]">
                    Includes standard making charges, BIS testing, & 3% Indian GST.
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={() => triggerDirectWhatsApp(activeProduct)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-5 rounded-lg text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  Inquire on WhatsApp
                </button>
                <button
                  onClick={() => onEnquire(activeProduct)}
                  className="w-full bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3 px-5 rounded-lg text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Request Custom Consultation
                </button>
                <div className="text-center">
                  <span className="text-[10px] text-zinc-500">
                    Feel free to call +91 9877424768 to speak directly with Sardar Krishna Singh.
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
