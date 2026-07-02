import React, { useState } from 'react';
import { X, Send, Sparkles, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Product, CustomEnquiry } from '../types';

interface EnquiryModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EnquiryModal({ product, isOpen, onClose }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    product 
      ? `I would like to inquire about the ${product.name} (~${product.weightGrams}g, ${product.purity} ${product.metalType}). Please provide details on making charges and availability.` 
      : 'Hello, I am interested in custom jewellery wedding collections. Please schedule a consultation.'
  );
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Name and Phone are required.");
      return;
    }

    // Persist enquiry
    const currentEnquiries: CustomEnquiry[] = JSON.parse(localStorage.getItem('enquiries') || '[]');
    const newEnquiry: CustomEnquiry = {
      id: `enq-${Date.now()}`,
      name,
      phone,
      email: email || undefined,
      jewelryType: product ? product.category : 'General / Wedding Custom Set',
      metalType: product ? product.metalType : 'Gold 22K',
      purity: product ? product.purity : '22K BIS Hallmark',
      approxWeight: product ? `${product.weightGrams}g` : 'Custom',
      message,
      status: 'pending',
      date: new Date().toLocaleDateString('en-IN')
    };

    currentEnquiries.push(newEnquiry);
    localStorage.setItem('enquiries', JSON.stringify(currentEnquiries));
    setSubmitted(true);
  };

  const handleWhatsAppEnquiry = () => {
    const waText = `✨ CONSULTATION ENQUIRY ✨\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nSubject: ${product ? `Enquiry for ${product.name}` : 'General Wedding / Custom consultation'}\n\nMessage: ${message}`;
    window.open(`https://wa.me/919877424768?text=${encodeURIComponent(waText)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-black/90 backdrop-blur-md animate-fade-in">
      <div className="bg-zinc-950 border border-gold-400/20 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 px-6 py-5 border-b border-gold-400/10 flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold block mb-0.5">
              Krishna Jewellers Moga
            </span>
            <h3 className="font-display text-lg text-white font-medium">
              {product ? 'Request Product Consultation' : 'Book Bespoke Consultation'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-zinc-900 border border-zinc-900 hover:border-gold-400 text-zinc-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {product && (
                <div className="bg-zinc-900/50 p-3.5 rounded-xl border border-gold-400/10 flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-lg border border-gold-400/10"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">{product.name}</h4>
                    <span className="text-[10px] text-gold-400 font-mono font-semibold block mt-0.5">
                      Est: ₹{product.price.toLocaleString('en-IN')} | {product.weightGrams}g | {product.purity}
                    </span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jasmeet Singh Brar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. jasmeet@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-zinc-400 mb-1.5 font-bold">Personalized Message</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-900 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:border-gold-400 outline-none text-xs resize-none"
                />
              </div>

              <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-3 px-4 rounded-lg text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4 text-luxury-black" />
                  Submit Offline Request
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (name && phone) {
                      handleWhatsAppEnquiry();
                    } else {
                      alert("Please fill name & phone to open customized WhatsApp prefill.");
                    }
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-lg text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  Send WhatsApp
                </button>
              </div>

            </form>
          ) : (
            <div className="text-center py-8 space-y-5 animate-fade-in">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto text-emerald-500 border border-emerald-500/20">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-display text-xl text-white font-medium">Enquiry Successfully Logged</h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  Thank you, <strong className="text-white">{name}</strong>. Your custom consultation ticket has been securely logged at Krishna Jewellers Moga. Our master artisan, Sardar Krishna Singh, will reach out to you within 2 business hours.
                </p>
              </div>

              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 space-y-2 text-left max-w-sm mx-auto">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Reference Ticket Details</p>
                <div className="text-xs space-y-1">
                  <div className="flex justify-between"><span className="text-zinc-500">Service:</span> <span className="text-zinc-300">{product ? product.category : 'Custom Wedding Design'}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-500">Purity Requested:</span> <span className="text-zinc-300">{product ? product.purity : '22k Gold'}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-500">Contact registered:</span> <span className="text-zinc-300">{phone}</span></div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-900 flex gap-2">
                <button
                  onClick={onClose}
                  className="flex-1 bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-300 font-bold py-2.5 px-4 rounded-lg text-xs transition-all"
                >
                  Continue Browsing Catalog
                </button>
                <a
                  href="tel:+919877424768"
                  className="bg-gold-400 hover:bg-gold-300 text-luxury-black font-extrabold py-2.5 px-4 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Now
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
