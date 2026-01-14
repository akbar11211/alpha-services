
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="max-w-2xl mb-20">
          <h1 className="text-5xl font-black text-slate-950 mb-6">Built for Clarity.</h1>
          <p className="text-xl text-slate-600 leading-relaxed font-medium">
            We provide the full spectrum of financial management, allowing you to focus on your core mission while we handle the complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <div key={service.id} className="bg-white p-12 rounded-4xl border border-slate-100 flex flex-col items-start shadow-sm hover:shadow-xl transition-all">
              <div className="size-16 bg-brand-sage rounded-2xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-3xl text-brand-evergreen">{service.icon}</span>
              </div>
              <h2 className="text-2xl font-black mb-4 text-slate-950">{service.title}</h2>
              <p className="text-slate-500 mb-8 leading-relaxed font-medium">
                {service.description} Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
              </p>
              <ul className="space-y-4 mb-10 w-full">
                {['Direct Accountant Access', 'Monthly Performance Reviews', 'Cloud-Based Workflow'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-400">
                    <span className="material-symbols-outlined text-brand-500 text-sm">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-auto inline-flex items-center gap-2 text-brand-evergreen font-bold text-sm border-b-2 border-brand-evergreen/10 hover:border-brand-evergreen transition-all pb-1">
                Discuss this solution
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-evergreen py-20 text-center">
        <div className="max-w-[800px] mx-auto px-6">
          <h2 className="text-3xl font-black text-white mb-6">Need a custom plan?</h2>
          <p className="text-brand-100 mb-10 text-lg">Every business is unique. We can tailor our services to fit your specific operational needs.</p>
          <Link to="/contact" className="bg-white text-brand-evergreen px-10 py-4 rounded-full font-bold hover:bg-brand-50 transition-all">
            Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
