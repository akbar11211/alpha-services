
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 py-12 md:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-100 text-brand-800 rounded-full mb-8 border border-brand-200">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">Trusted by 2,000+ Founders</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-slate-950 mb-8">
              Bookkeeping for the <span className="text-brand-evergreen">Modern Economy.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-[580px] mb-10 mx-auto lg:mx-0">
              Professional accounting tailored for gig workers, startups, and savvy investors. Gain total clarity without the stress.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/contact"
                className="bg-brand-evergreen text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl shadow-brand-evergreen/10 hover:translate-y-[-2px] hover:shadow-2xl transition-all"
              >
                Get Started
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-full hover:bg-slate-50 transition-all"
              >
                View Services
              </Link>
            </div>
          </div>
          
          <div className="flex-1 relative w-full max-w-[500px]">
            <div className="absolute inset-0 bg-brand-200/30 blur-[120px] rounded-full"></div>
            <div className="relative aspect-square rounded-4xl border-[12px] border-white shadow-2xl overflow-hidden">
               <img 
                src="https://picsum.photos/seed/accounting/800/800" 
                alt="Accounting Dashboard" 
                className="w-full h-full object-cover grayscale-[0.2]"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-brand-100 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-brand-700">trending_up</span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-slate-400">Monthly Yield</p>
                    <p className="text-md font-bold text-slate-800">+$14,200.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="bg-white py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-brand-evergreen font-black text-xs uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-950">Financial intelligence at every step.</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-8 rounded-3xl border border-slate-100 bg-brand-sage/30 hover:bg-white hover:border-brand-evergreen/20 hover:shadow-2xl transition-all text-center">
                <div className="size-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-8 mx-auto group-hover:bg-brand-evergreen group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-900">{service.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.description}</p>
                <Link to="/services" className="text-brand-evergreen font-bold text-xs uppercase tracking-widest hover:underline">
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="max-w-[1200px] mx-auto px-6 py-24 text-center">
         <div className="max-w-3xl mx-auto">
            <span className="material-symbols-outlined text-brand-evergreen/20 text-7xl mb-6">format_quote</span>
            <p className="text-2xl md:text-3xl font-medium italic text-slate-700 mb-8 leading-snug">
              "Alpha Services changed how I view my business finances. I went from dreading tax season to having total confidence in my growth trajectory."
            </p>
            <div className="flex flex-col items-center">
              <img src="https://picsum.photos/seed/ceo/100/100" className="size-14 rounded-full border-2 border-white shadow-md mb-3" />
              <p className="font-bold text-slate-900">Sarah Jenkins</p>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Founder, Verve Media</p>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
