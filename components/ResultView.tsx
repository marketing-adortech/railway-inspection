
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { CheckCircle, RotateCcw, Mail, ArrowLeft, MapPin, Phone, X, Lock, Unlock, User, Building, Send } from 'lucide-react';

interface ResultViewProps {
  product: Product;
  onRestart: () => void;
  onBack: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ product, onRestart, onBack }) => {
  const [showContact, setShowContact] = useState(false);
  
  // Lead Gen State
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.company) {
      // In a real app, send data to backend here
      setIsUnlocked(true);
      setShowLeadForm(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 md:p-8 relative">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="absolute top-6 left-6 text-slate-400 hover:text-white flex items-center gap-2 transition-colors z-20"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
      >
        {/* Left: Image */}
        <div className="w-full md:w-5/12 relative h-64 md:h-auto bg-slate-800 shrink-0">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
          <div className="absolute top-6 left-6 bg-emerald-500/90 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md shadow-lg">
            Recommended Solution
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col relative">
          {showContact ? (
            <div className="h-full flex flex-col animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black">Contact Us</h2>
                <button 
                  onClick={() => setShowContact(false)}
                  className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 overflow-y-auto pr-1 custom-scrollbar flex-1">
                {/* Canada Office */}
                <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                  <div className="flex gap-4">
                    <div className="p-3 bg-sky-500/10 rounded-lg text-sky-400 shrink-0 h-fit">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-sky-400 text-sm uppercase tracking-wider mb-1">Office (Canada)</h3>
                      <p className="text-slate-300 leading-relaxed text-sm">
                        206 Finch Ave. E., North York, Ontario, Canada M2N 4R9
                      </p>
                    </div>
                  </div>
                </div>

                {/* US Office */}
                <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
                  <div className="flex gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400 shrink-0 h-fit">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-emerald-400 text-sm uppercase tracking-wider mb-1">Office (USA)</h3>
                      <p className="text-slate-300 leading-relaxed text-sm">
                        3467 Mason Ridge Dr. NE, Grand Rapids, MI, USA 49525
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contacts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <a href="tel:+12899325661" className="flex items-center gap-3 p-4 bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-all group">
                    <Phone size={20} className="text-sky-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Tel (CA)</div>
                      <div className="font-mono text-sm group-hover:text-sky-300 transition-colors">+1-289-932-5661</div>
                    </div>
                  </a>

                  <a href="tel:+16162875877" className="flex items-center gap-3 p-4 bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-all group">
                    <Phone size={20} className="text-emerald-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Tel (US)</div>
                      <div className="font-mono text-sm group-hover:text-emerald-300 transition-colors">+1-616-287-5877</div>
                    </div>
                  </a>
                </div>

                <a href="mailto:info@adortech.com" className="flex items-center gap-4 p-5 bg-slate-800/30 hover:bg-slate-800 border border-slate-700/50 rounded-xl transition-all group">
                  <div className="p-2 bg-slate-700/50 rounded-lg text-slate-300 group-hover:text-white group-hover:bg-slate-600 transition-colors">
                    <Mail size={24} />
                  </div>
                  <div className="text-lg text-slate-200 group-hover:text-white transition-colors">
                    info@adortech.com
                  </div>
                </a>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-800">
                <button 
                  onClick={() => setShowContact(false)}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-bold transition-colors"
                >
                  Back to Product
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header - Always Visible */}
              <div className="mb-8 relative z-30">
                <div className="text-sky-400 text-sm font-bold tracking-widest uppercase mb-2">
                  {product.category} {product.subCategory && `— ${product.subCategory}`}
                </div>
                <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">{product.name}</h1>
                <p className="text-lg text-slate-300 leading-relaxed border-l-4 border-sky-500 pl-4">
                  {product.description}
                </p>
              </div>

              {/* Gated Content Area */}
              <div className="flex-1 flex flex-col relative">
                
                {/* Product Details (Blurred if Locked) */}
                <div className={`flex-1 flex flex-col transition-all duration-700 ${!isUnlocked ? 'filter blur-md opacity-30 select-none pointer-events-none' : 'blur-0 opacity-100'}`}>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {product.specs.map((spec, i) => (
                      <div key={i} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                        <span className="block text-[10px] text-slate-500 uppercase font-bold">{spec.label}</span>
                        <span className="text-white font-mono">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-10 flex-1">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                        <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-8 border-t border-slate-800">
                    <button 
                      onClick={() => setShowContact(true)}
                      className="flex-1 bg-sky-600 hover:bg-sky-500 text-white py-3 px-6 rounded-lg font-bold transition-all shadow-lg hover:shadow-sky-500/25 flex items-center justify-center gap-2"
                    >
                      <Mail size={18} /> Contact Us
                    </button>
                    <button 
                      onClick={onRestart}
                      className="px-6 py-3 rounded-lg border border-slate-600 hover:bg-slate-800 text-slate-300 font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      <RotateCcw size={18} /> Start Over
                    </button>
                  </div>
                </div>

                {/* Overlays */}
                {!isUnlocked && (
                  <div className="absolute inset-0 z-40 flex items-center justify-center">
                    {!showLeadForm ? (
                      /* Show More Button Overlay */
                      <div className="w-full h-full flex items-end justify-center pb-12 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent">
                        <motion.button
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowLeadForm(true)}
                          className="bg-white text-slate-900 font-black py-4 px-10 rounded-full shadow-[0_0_40px_rgba(255,255,255,0.2)] flex items-center gap-3 text-lg"
                        >
                          <Lock size={20} className="text-sky-600" />
                          Show More!
                        </motion.button>
                      </div>
                    ) : (
                      /* Lead Gen Form Overlay */
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full h-full bg-slate-900/95 backdrop-blur-md p-6 flex flex-col justify-center rounded-xl border border-slate-700/50 shadow-2xl"
                      >
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="text-xl font-bold text-white">Unlock Details</h3>
                          <button onClick={() => setShowLeadForm(false)} className="text-slate-500 hover:text-white">
                            <X size={20} />
                          </button>
                        </div>
                        
                        <form onSubmit={handleUnlock} className="space-y-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Full Name</label>
                            <div className="relative">
                              <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                              <input 
                                required
                                name="name"
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Business Email</label>
                            <div className="relative">
                              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                              <input 
                                required
                                name="email"
                                type="email"
                                placeholder="john@company.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Company Name</label>
                            <div className="relative">
                              <Building size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                              <input 
                                required
                                name="company"
                                type="text"
                                placeholder="Tech Industries Ltd."
                                value={formData.company}
                                onChange={handleInputChange}
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
                              />
                            </div>
                          </div>

                          <button 
                            type="submit"
                            className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-bold py-3 rounded-lg shadow-lg transform transition-all active:scale-95 mt-4 flex items-center justify-center gap-2"
                          >
                            <Unlock size={18} />
                            View Solution
                          </button>
                        </form>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ResultView;
