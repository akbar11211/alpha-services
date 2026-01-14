
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-[70vh] flex items-center py-20">
      <div className="max-w-[1200px] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-black text-slate-950 mb-8">Let's build something solid.</h1>
            <p className="text-xl text-slate-600 font-medium mb-12">
              Ready to take the complexity out of your books? Reach out and we'll get back to you within 24 hours.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="size-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-brand-evergreen">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Us</p>
                  <p className="text-lg font-bold text-slate-800">hello@alpha.finance</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-brand-evergreen">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Call Us</p>
                  <p className="text-lg font-bold text-slate-800">+1 (415) 555-0123</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 md:p-14 rounded-4xl border border-slate-100 shadow-2xl">
            {submitted ? (
              <div className="text-center py-10 animate-in zoom-in-95 duration-500">
                <div className="size-20 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                </div>
                <h2 className="text-2xl font-black mb-4">Message Sent!</h2>
                <p className="text-slate-500 font-medium">Thank you for reaching out. One of our advisors will be in touch shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-brand-evergreen font-bold text-sm underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-evergreen transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-evergreen transition-all"
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Service Interest</label>
                  <select className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-evergreen transition-all">
                    <option>Bookkeeping</option>
                    <option>Tax Planning</option>
                    <option>Payroll</option>
                    <option>CFO Advisory</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-brand-evergreen transition-all"
                    placeholder="Tell us about your business..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-brand-evergreen text-white py-5 rounded-full font-black text-lg shadow-lg hover:bg-brand-900 transition-all active:scale-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
