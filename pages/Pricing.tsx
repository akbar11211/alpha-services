
import React from 'react';
import { Link } from 'react-router-dom';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h1 className="text-5xl font-black text-slate-950 mb-6">Simple, Transparent Pricing.</h1>
          <p className="text-xl text-slate-600 font-medium">
            No hidden fees. Choose a plan that scales with your ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.name} 
              className={`relative p-10 rounded-4xl border transition-all flex flex-col ${
                plan.isPopular 
                ? 'bg-white border-brand-evergreen shadow-2xl scale-105 z-10' 
                : 'bg-white/50 border-slate-100 hover:border-slate-300'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-evergreen text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  Recommended
                </div>
              )}
              <h3 className="text-lg font-black text-slate-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-slate-950">{plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-slate-400 font-bold">/mo</span>}
              </div>
              
              <ul className="space-y-5 mb-12 flex-grow">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3 text-sm font-medium text-slate-600">
                    <span className="material-symbols-outlined text-brand-600 text-[18px]">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link 
                to="/contact" 
                className={`w-full py-4 rounded-full font-black text-center transition-all ${
                  plan.isPopular 
                  ? 'bg-brand-evergreen text-white hover:bg-brand-900 shadow-lg' 
                  : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Choose {plan.name}
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-white p-12 rounded-4xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-black mb-4">Enterprise Solutions</h2>
            <p className="text-slate-500 font-medium">Large organizations with complex entity structures and consolidated reporting requirements need a specialized approach. Let's talk about your roadmap.</p>
          </div>
          <Link to="/contact" className="bg-brand-evergreen text-white px-10 py-4 rounded-full font-bold shadow-md hover:bg-brand-900 transition-all whitespace-nowrap">
            Inquire for Enterprise
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
