
import React from 'react';
import { INDUSTRIES } from '../constants';
import { Link } from 'react-router-dom';

const Industries: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-black text-slate-950 mb-6">Financial Expertise by Domain.</h1>
          <p className="text-xl text-slate-600 font-medium">
            Generic bookkeeping doesn't cut it. We specialize in industries with complex accounting requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {INDUSTRIES.map((industry) => (
            <div key={industry.name} className="group relative overflow-hidden rounded-4xl bg-white border border-slate-100 shadow-sm">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={industry.image} 
                  alt={industry.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.2]"
                />
              </div>
              <div className="p-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 bg-brand-sage rounded-xl flex items-center justify-center text-brand-evergreen">
                    <span className="material-symbols-outlined">{industry.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">{industry.name}</h3>
                </div>
                <p className="text-slate-500 font-medium leading-relaxed mb-8">
                  {industry.description} We understand the nuances of this space, from managing complex cap tables to navigating specific tax incentives.
                </p>
                <Link to="/contact" className="bg-slate-950 text-white text-sm font-bold px-8 py-3 rounded-full hover:bg-brand-evergreen transition-all inline-block">
                  Explore Case Studies
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Industries;
