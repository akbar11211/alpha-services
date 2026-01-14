
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h1 className="text-5xl font-black text-slate-950 mb-8 leading-tight">We're on a mission to humanize finance.</h1>
            <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8">
              Alpha Services was founded on a simple premise: business owners shouldn't have to be accountants to understand their own success. 
            </p>
            <p className="text-lg text-slate-500 leading-relaxed font-medium">
              We combine elite financial expertise with cutting-edge technology to create a seamless, transparent experience. We aren't just a service provider; we're your strategic partner in growth.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/team1/400/500" className="rounded-3xl shadow-lg mt-8" alt="Team 1" />
            <img src="https://picsum.photos/seed/team2/400/500" className="rounded-3xl shadow-lg" alt="Team 2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { label: 'Integrity', desc: 'Absolute transparency in every transaction and reporting cycle.' },
            { label: 'Innovation', desc: 'Leveraging modern tech to automate the mundane and focus on the strategic.' },
            { label: 'Partnership', desc: 'Your business success is the only metric that matters to us.' },
          ].map(value => (
            <div key={value.label} className="p-10 bg-white rounded-4xl border border-slate-100 shadow-sm">
              <div className="size-16 bg-brand-sage rounded-full flex items-center justify-center mx-auto mb-6">
                 <span className="material-symbols-outlined text-brand-evergreen">favorite</span>
              </div>
              <h3 className="text-xl font-black mb-4">{value.label}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
