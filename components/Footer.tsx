
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-12">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <div className="bg-brand-evergreen p-1.5 rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[20px]">account_balance_wallet</span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-evergreen">Alpha</h2>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
              Modern accounting for visionary builders. We handle the complexity so you can focus on growth.
            </p>
          </div>
          
          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-brand-evergreen">Company</h5>
            <ul className="flex flex-col gap-4 text-slate-500 font-bold text-sm">
              <li><Link to="/about" className="hover:text-brand-evergreen transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-evergreen transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-brand-evergreen transition-colors">Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-brand-evergreen transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-brand-evergreen">Solutions</h5>
            <ul className="flex flex-col gap-4 text-slate-500 font-bold text-sm">
              <li><Link to="/industries" className="hover:text-brand-evergreen transition-colors">Small Business</Link></li>
              <li><Link to="/industries" className="hover:text-brand-evergreen transition-colors">Freelance</Link></li>
              <li><Link to="/industries" className="hover:text-brand-evergreen transition-colors">E-commerce</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] mb-6 text-brand-evergreen">Legal</h5>
            <ul className="flex flex-col gap-4 text-slate-500 font-bold text-sm">
              <li><a href="#" className="hover:text-brand-evergreen transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-evergreen transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold text-slate-400">© 2024 Alpha Services Inc. All rights reserved.</p>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
            <span className="material-symbols-outlined text-[16px]">location_on</span>
            San Francisco, CA
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
