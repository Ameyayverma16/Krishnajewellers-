import React, { useState } from 'react';
import { Sparkles, Compass, Check, HelpCircle, FileText, Send, Share2 } from 'lucide-react';
import { GoldRate } from '../types';

interface CustomJewelleryPlannerProps {
  rates: GoldRate;
}

export default function CustomJewelleryPlanner({ rates }: CustomJewelleryPlannerProps) {
  const [step, setStep] = useState<number>(1);
  const [jewelryType, setJewelryType] = useState<string>('Ring');
  const [metal, setMetal] = useState<string>('22K Gold');
  const [purityCode, setPurityCode] = useState<string>('BIS 916 Hallmark');
  const [weight, setWeight] = useState<number>(8); // Default grams
  const [stoneType, setStoneType] = useState<string>('No Stones (Pure Metal)');
  const [engraving, setEngraving] = useState<string>('');
  const [ringSize, setRingSize] = useState<string>('14 (Standard)');
  const [customDescription, setCustomDescription] = useState<string>('');
  const [clientName, setClientName] = useState<string>('');
  const [clientPhone, setClientPhone] = useState<string>('');

  const jewelryTypes = ['Ring', 'Pendant', 'Necklace Set', 'Earrings', 'Bracelet', 'Bangle', 'Corporate Gift'];
  
  const metals = [
    { name: '22K Gold', desc: '91.6% Pure Gold - Ideal for traditional Indian wedding jewellery.', hallmark: 'BIS 916 Hallmark', rate: rates.gold22k },
    { name: '18K Gold', desc: '75.0% Pure Gold - Highly durable for luxury diamond settings.', hallmark: '750 Gold Hallmark', rate: Math.round(rates.gold24k * 0.75) },
    { name: '24K Gold Bar', desc: '99.9% Purest Gold - Perfect for premium investment biscuits/coins.', hallmark: '999 Pure Gold', rate: rates.gold24k },
    { name: '925 Silver', desc: '92.5% Pure Sterling Silver - Ideal for cutlery and modern jewellery.', hallmark: '925 Hallmarked', rate: rates.silver },
    { name: 'Platinum', desc: '95% Pure Platinum - High durability luxury metal with white sheen.', hallmark: 'PT950 Hallmark', rate: rates.gold24k * 0.6 } // Estimated Platinum rate
  ];

  const stones = [
    { name: 'No Stones (Pure Metal)', price: 0, desc: 'Sleek plain premium metal finish' },
    { name: 'Kundan Polki (Traditional)', price: 25000, desc: 'Classic uncut diamonds nested in gold foil' },
    { name: 'Brilliant Cut VVS Diamonds', price: 65000, desc: 'Supreme grade diamonds with pure white scintillation' },
    { name: 'Emerald / Panna Accent', price: 15000, desc: 'Rich green gemstone pairing' },
    { name: 'Ruby / Manik Accent', price: 18000, desc: 'Dazzling deep red gemstone pairing' }
  ];

  // Calculations
  const selectedMetalObj = metals.find(m => m.name === metal) || metals[0];
  const metalRate = selectedMetalObj.rate;
  const rawMetalPrice = metalRate * weight;
  const selectedStoneObj = stones.find(s => s.name === stoneType) || stones[0];
  const stoneCost = selectedStoneObj.price;
  
  const makingChargePct = 12; // 12% standard making charges for custom crafting
  const makingCharges = (rawMetalPrice * makingChargePct) / 100;
  
  const subtotal = rawMetalPrice + stoneCost + makingCharges;
  const gst = subtotal * 0.03; // 3% Indian GST
  const estimatedTotal = subtotal + gst;

  const handleNext = () => setStep(prev => Math.min(prev + 1, 4));
  const handleBack = () => setStep(prev => Math.max(prev - 1, 1));

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) {
      alert("Please fill in your Name and Phone Number to finalize.");
      return;
    }

    // Save locally
    const savedRequests = JSON.parse(localStorage.getItem('custom_requests') || '[]');
    const newRequest = {
      id: `custom-${Date.now()}`,
      clientName,
      clientPhone,
      jewelryType,
      metal,
      weight,
      stoneType,
      engraving,
      ringSize: jewelryType === 'Ring' ? ringSize : undefined,
      customDescription,
      estimatedTotal,
      date: new Date().toLocaleDateString('en-IN')
    };
    savedRequests.push(newRequest);
    localStorage.setItem('custom_requests', JSON.stringify(savedRequests));

    // Construct WhatsApp message
    const waText = `✨ CUSTOM JEWELLERY REQUEST ✨\n\nKrishna Jewellers Moga,\nI am interested in designing a custom jewellery masterpiece.\n\n*Client Details*:\n- Name: ${clientName}\n- Phone: ${clientPhone}\n\n*Jewellery Specifications*:\n- Type: ${jewelryType}\n- Metal: ${metal} (${selectedMetalObj.hallmark})\n- Approx Weight: ${weight} grams\n- Stones: ${stoneType}\n- Ring Size: ${jewelryType === 'Ring' ? ringSize : 'N/A'}\n- Custom Engraving: ${engraving || 'None'}\n- Design Details: ${customDescription || 'None'}\n\n*Estimated Valuation*:\n- Est. Invoice Cost: ₹${Math.round(estimatedTotal).toLocaleString('en-IN')}\n\nCan you please check the availability of design drafts or schedule a digital consultation?`;
    
    window.open(`https://wa.me/919877424768?text=${encodeURIComponent(waText)}`, '_blank');
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setJewelryType('Ring');
    setMetal('22K Gold');
    setWeight(8);
    setStoneType('No Stones (Pure Metal)');
    setEngraving('');
    setCustomDescription('');
    setClientName('');
    setClientPhone('');
  };

  return (
    <div id="custom-design" className="bg-zinc-950/40 border border-gold-400/10 rounded-2xl p-6 md:p-8 lg:p-12 relative overflow-hidden backdrop-blur-md">
      <div className="absolute top-0 left-0 w-48 h-48 bg-gold-400/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold flex items-center justify-center gap-1.5 mb-2">
            <Compass className="w-4 h-4 animate-spin-slow text-gold-400" />
            Bespoke Custom Studio
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-white font-medium mb-3">Design Your Dream Jewellery</h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Since 1999, we have crafted over 500+ personalized masterpieces. Turn your inspiration, family heirloom sketch, or dream model into hallmarked reality.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="flex justify-between items-center max-w-md mx-auto mb-12 relative">
          <div className="absolute left-0 right-0 h-0.5 bg-zinc-800 top-1/2 -translate-y-1/2 -z-10"></div>
          <div className="absolute left-0 h-0.5 bg-gold-400 top-1/2 -translate-y-1/2 -z-10 transition-all duration-300" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
          
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step >= s
                  ? 'bg-gold-400 text-luxury-black font-extrabold ring-4 ring-gold-400/20'
                  : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
              }`}
            >
              {step > s ? <Check className="w-4 h-4 stroke-[3]" /> : s}
            </div>
          ))}
        </div>

        {/* Form Steps Container */}
        <div className="bg-zinc-950/75 border border-zinc-900 rounded-xl p-6 md:p-8 shadow-xl min-h-[350px] flex flex-col justify-between">
          
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-gold-300 font-display text-lg mb-1">Step 1: Select Jewellery Type & Silhouette</h3>
                <p className="text-xs text-zinc-400">Which jewellery shape should we design for you?</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {jewelryTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setJewelryType(type)}
                    className={`py-3 px-4 rounded-xl text-xs font-semibold tracking-wider text-center border transition-all ${
                      jewelryType === type
                        ? 'border-gold-400 bg-gold-400/10 text-gold-400 shadow-md font-bold'
                        : 'border-zinc-850 bg-zinc-900/30 text-zinc-400 hover:border-gold-400/30 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {jewelryType === 'Ring' && (
                <div className="mt-4 pt-4 border-t border-zinc-900">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs uppercase tracking-wider text-zinc-400">Ring Size (Indian/Asian scale)</label>
                    <span className="text-xs font-bold text-gold-400">Size: {ringSize}</span>
                  </div>
                  <select
                    value={ringSize}
                    onChange={(e) => setRingSize(e.target.value)}
                    className="w-full bg-zinc-900 text-zinc-300 border border-zinc-800 rounded-lg py-2.5 px-4 outline-none focus:border-gold-400 text-xs"
                  >
                    {['6 (Petite)', '8', '10', '12', '14 (Standard)', '16', '18', '20 (Large)', 'Custom Measurement'].map(sz => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-gold-300 font-display text-lg mb-1">Step 2: Metal, Purity & Weight Selection</h3>
                <p className="text-xs text-zinc-400">Pick your pure canvas. Hallmarked for 100% genuine validation.</p>
              </div>

              <div className="space-y-3">
                {metals.map((m) => (
                  <label
                    key={m.name}
                    onClick={() => {
                      setMetal(m.name);
                      setPurityCode(m.hallmark);
                    }}
                    className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-2 cursor-pointer transition-all ${
                      metal === m.name
                        ? 'border-gold-400 bg-gold-400/5'
                        : 'border-zinc-900 bg-zinc-900/20 text-zinc-400 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${metal === m.name ? 'border-gold-400' : 'border-zinc-600'}`}>
                        {metal === m.name && <div className="w-2 h-2 rounded-full bg-gold-400"></div>}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{m.name} <span className="text-[10px] text-gold-400 font-mono font-normal ml-2">{m.hallmark}</span></span>
                        <span className="text-[11px] text-zinc-400 block mt-0.5">{m.desc}</span>
                      </div>
                    </div>
                    <div className="text-xs font-mono font-semibold text-gold-400">
                      ₹{m.rate.toLocaleString('en-IN')}/g
                    </div>
                  </label>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-900">
                <div className="flex justify-between mb-2">
                  <label className="text-xs uppercase tracking-wider text-zinc-400">Target Metal Weight (Grams)</label>
                  <span className="text-xs font-bold text-gold-400">{weight} grams</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="120"
                  step="0.5"
                  value={weight}
                  onChange={(e) => setWeight(parseFloat(e.target.value))}
                  className="w-full accent-gold-400 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                  <span>2g (Light ring)</span>
                  <span>45g (Bangles)</span>
                  <span>120g (Heavy Choker)</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h3 className="text-gold-300 font-display text-lg mb-1">Step 3: Accents & Personalization</h3>
                  <p className="text-xs text-zinc-400">Incorporate certified premium stones and custom engravings.</p>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">Select Diamonds/Gems</label>
                  <select
                    value={stoneType}
                    onChange={(e) => setStoneType(e.target.value)}
                    className="w-full bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-lg py-2.5 px-4 outline-none focus:border-gold-400 text-xs"
                  >
                    {stones.map(s => (
                      <option key={s.name} value={s.name}>{s.name} {s.price > 0 ? `(+₹${s.price.toLocaleString('en-IN')})` : ''}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Laser Engraving (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. 'Aman & Raman 1999', 'Ek Onkar', Initials"
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value)}
                    className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1">Design Notes & Upload Link</label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about the design. e.g., 'Modern floral carving with an antique look' or drop a Google Drive/Pinterest image URL here."
                    value={customDescription}
                    onChange={(e) => setCustomDescription(e.target.value)}
                    className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs resize-none"
                  />
                </div>
              </div>

              {/* Instant Bill Card */}
              <div className="lg:col-span-5 bg-zinc-900/60 p-5 rounded-xl border border-gold-400/20 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-gold-300 font-bold mb-4 border-b border-zinc-800 pb-2">Estimated Crafted Quote</h4>
                  
                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">{jewelryType} Base Weight ({weight}g)</span>
                      <span className="text-white">₹{rawMetalPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Embellishments</span>
                      <span className="text-white">₹{stoneCost.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Custom Hand-carving (12%)</span>
                      <span className="text-white">₹{Math.round(makingCharges).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-800 pb-2.5">
                      <span className="text-zinc-400">Govt. GST Tax (3%)</span>
                      <span className="text-white">₹{Math.round(gst).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-xs uppercase tracking-widest font-bold text-gold-400">Estimated Total</span>
                    <span className="text-xl font-accent font-bold text-gold-400">
                      ₹{Math.round(estimatedTotal).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-500 leading-tight">
                    *Handcrafted estimates are valid for 7 days based on bullion rate fluctuations in Moga market.
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-6 space-y-6 animate-fade-in max-w-lg mx-auto">
              <div className="w-16 h-16 bg-gold-400/10 rounded-full flex items-center justify-center mx-auto text-gold-400 ring-4 ring-gold-400/5">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <h3 className="font-display text-2xl text-gold-300 font-medium">Bespoke Blueprint Complete</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Your custom specsheet for a <strong className="text-white">{weight}g {metal} {jewelryType}</strong> has been dynamically calculated. Submit your details to open direct communication with the designer.
                </p>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-3.5 text-left bg-zinc-900/50 p-5 rounded-xl border border-zinc-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jaswinder Singh"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-zinc-950 text-white rounded-lg px-3.5 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1">Your Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9800000000"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full bg-zinc-950 text-white rounded-lg px-3.5 py-2 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3 px-5 rounded-lg text-xs transition-all uppercase tracking-wider shadow-lg shadow-gold-400/10 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-luxury-black" />
                    Submit & Send Custom Quote via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full text-zinc-500 hover:text-zinc-300 text-[11px] font-bold py-2 mt-2 transition-all"
                  >
                    Design Another Masterpiece
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Navigation controls */}
          {step < 4 && (
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-zinc-900">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={`text-xs font-bold transition-all px-4 py-2 rounded-lg ${
                  step === 1
                    ? 'text-zinc-600 cursor-not-allowed opacity-30'
                    : 'text-zinc-300 hover:text-white border border-zinc-800 bg-zinc-900/40'
                }`}
              >
                Back
              </button>

              <div className="text-zinc-500 text-xs font-medium font-mono">
                Step {step} of 3
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="bg-gold-400 text-luxury-black font-extrabold hover:bg-gold-300 px-5 py-2 rounded-lg text-xs tracking-wider uppercase transition-all"
              >
                {step === 3 ? 'Review Design' : 'Next Step'}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
