import React, { useState } from 'react';
import { Sparkles, Calculator, HelpCircle, Phone, ArrowUpRight, TrendingUp } from 'lucide-react';
import { GoldRate } from '../types';

interface GoldRateCalculatorProps {
  rates: GoldRate;
}

export default function GoldRateCalculator({ rates }: GoldRateCalculatorProps) {
  const [metal, setMetal] = useState<'24K' | '22K' | '18K' | 'Silver'>('22K');
  const [weight, setWeight] = useState<number>(10);
  const [makingCharges, setMakingCharges] = useState<number>(10); // Standard 10% making charges
  const [showExplanation, setShowExplanation] = useState(false);

  // Get price per gram
  const getPricePerGram = () => {
    switch (metal) {
      case '24K': return rates.gold24k;
      case '22K': return rates.gold22k;
      case '18K': return Math.round(rates.gold24k * 0.75); // 18K is 75% of 24K
      case 'Silver': return rates.silver;
    }
  };

  const pricePerGram = getPricePerGram();
  const rawMetalValue = pricePerGram * weight;
  const makingChargesValue = (rawMetalValue * makingCharges) / 100;
  const subtotal = rawMetalValue + makingChargesValue;
  const gstValue = subtotal * 0.03; // Standard 3% GST in India for jewellery
  const totalValue = subtotal + gstValue;

  const handleWhatsAppEnquiry = () => {
    const text = `Hello Krishna Jewellers Moga, I calculated an estimate on your website for:\n- Metal: ${metal} Gold/Silver\n- Weight: ${weight}g\n- Approx Rate: ₹${pricePerGram}/g\n- Estimated Total (inc. ${makingCharges}% making + 3% GST): ₹${Math.round(totalValue).toLocaleString('en-IN')}.\nCould you please confirm the current rate and custom design charges?`;
    window.open(`https://wa.me/919877424768?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div id="gold-calculator" className="glassmorphic rounded-2xl overflow-hidden p-6 lg:p-8 relative border border-gold-400/20 shadow-2xl bg-luxury-black">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-gold-400/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs tracking-widest text-gold-300 font-accent uppercase">Live in Moga, Punjab</span>
          </div>
          <h3 className="font-display text-2xl lg:text-3xl text-white font-medium">Daily Jewellery Rates</h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-400 bg-zinc-900/60 px-3 py-1.5 rounded-full border border-zinc-800">
          <TrendingUp className="w-3.5 h-3.5 text-gold-400" />
          Last updated: {rates.lastUpdated}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-zinc-900/40 border border-gold-400/10 p-4 rounded-xl flex justify-between items-center hover:border-gold-400/30 transition-all">
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider mb-1">24k Pure Gold (per gram)</p>
            <p className="text-xl font-accent font-semibold text-white">₹{rates.gold24k.toLocaleString('en-IN')}</p>
          </div>
          <span className="text-xs text-gold-400 font-semibold bg-gold-400/10 px-2 py-1 rounded">Hallmarked</span>
        </div>
        <div className="bg-zinc-900/40 border border-gold-400/15 p-4 rounded-xl flex justify-between items-center hover:border-gold-400/35 transition-all relative">
          <div className="absolute -top-2.5 right-4 bg-gold-400 text-luxury-black text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider uppercase">Most Popular</div>
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider mb-1">22k Ornament Gold (per gram)</p>
            <p className="text-xl font-accent font-semibold text-gold-400">₹{rates.gold22k.toLocaleString('en-IN')}</p>
          </div>
          <span className="text-xs text-gold-400 font-semibold bg-gold-400/10 px-2 py-1 rounded">BIS 916</span>
        </div>
        <div className="bg-zinc-900/40 border border-gold-400/10 p-4 rounded-xl flex justify-between items-center hover:border-gold-400/30 transition-all">
          <div>
            <p className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Chandi / Silver (per gram)</p>
            <p className="text-xl font-accent font-semibold text-white">₹{rates.silver.toLocaleString('en-IN')}</p>
          </div>
          <span className="text-xs text-gold-400 font-semibold bg-gold-400/10 px-2 py-1 rounded">92.5 Pure</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Panel */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="font-display text-lg text-white font-medium flex items-center gap-2">
            <Calculator className="w-5 h-5 text-gold-400" />
            Instant Rate Estimator
          </h4>

          <div>
            <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">Select Metal Purity</label>
            <div className="grid grid-cols-4 gap-2">
              {(['22K', '24K', '18K', 'Silver'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetal(m)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold tracking-wider border transition-all ${
                    metal === m
                      ? 'bg-gold-400 text-luxury-black border-gold-400 font-bold'
                      : 'bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:border-gold-400/30'
                  }`}
                >
                  {m === 'Silver' ? 'Silver' : `${m} Gold`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">Weight (Grams)</label>
              <div className="relative">
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                  className="w-full bg-zinc-950/80 text-white rounded-lg px-4 py-3 border border-zinc-800 focus:border-gold-400 outline-none text-sm"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-400">g</span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs uppercase tracking-wider text-zinc-400">Making Charges</label>
                <span className="text-xs font-bold text-gold-400">{makingCharges}%</span>
              </div>
              <div className="relative pt-1">
                <input
                  type="range"
                  min="5"
                  max="20"
                  step="1"
                  value={makingCharges}
                  onChange={(e) => setMakingCharges(parseInt(e.target.value) || 0)}
                  className="w-full accent-gold-400 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                  <span>5% (Simple)</span>
                  <span>20% (Intricate)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-zinc-950/50 p-4 border border-zinc-900 rounded-xl">
            <HelpCircle className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <div>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="text-xs text-gold-300 font-semibold hover:underline flex items-center gap-1"
              >
                How is the final ornament price calculated? {showExplanation ? '[-]' : '[+]'}
              </button>
              {showExplanation && (
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Indian Jewellery formula: <br />
                  <strong className="text-white">Price = (Metal Weight × Gold/Silver Rate) + Making Charges + 3% GST.</strong> <br />
                  Our calculations are aligned with Jewellers Association guidelines and reflect 100% genuine hallmarked purity values. Making charges fluctuate based on hand-carving complexity.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right Estimation Breakdown Panel */}
        <div className="lg:col-span-5 bg-zinc-950/80 rounded-xl p-5 border border-gold-400/10 flex flex-col justify-between">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold-300 font-semibold mb-4 border-b border-zinc-900 pb-2">Estimated Invoice Breakdown</h4>
            
            <div className="space-y-3.5">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Metal Price ({weight}g × ₹{pricePerGram})</span>
                <span className="text-white font-medium">₹{rawMetalValue.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Making Charges ({makingCharges}%)</span>
                <span className="text-white font-medium">₹{Math.round(makingChargesValue).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-zinc-900 pb-3">
                <span className="text-zinc-400">Subtotal</span>
                <span className="text-white font-medium">₹{Math.round(subtotal).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">Govt. GST (3%)</span>
                <span className="text-white font-medium">₹{Math.round(gstValue).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gold-400/15">
            <div className="flex justify-between items-baseline mb-5">
              <span className="text-xs uppercase tracking-widest font-bold text-gold-400">Estimated Total</span>
              <span className="text-2xl font-accent font-bold text-gold-400">
                ₹{Math.round(totalValue).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleWhatsAppEnquiry}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5"
              >
                Inquire on WhatsApp
              </button>
              <a
                href="tel:+919877424768"
                className="border border-gold-400/20 hover:border-gold-400 bg-zinc-950 text-gold-400 hover:text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Store
              </a>
            </div>
            <p className="text-[10px] text-zinc-500 text-center mt-3 leading-tight">
              *The above is an approximate quote. Actual price may slightly vary in-store based on exact final ornaments weight and daily market prices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
