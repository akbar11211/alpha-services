
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Industries', path: '/industries' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-4 py-6 pointer-events-none">
      <nav 
        className={`flex items-center justify-between w-full max-w-[1100px] bg-white/70 backdrop-blur-xl border border-white/40 px-6 py-2.5 rounded-full shadow-lg transition-all duration-500 pointer-events-auto ${
          scrolled ? 'py-2 shadow-xl' : ''
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-brand-evergreen p-1.5 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-6">
            <span className="material-symbols-outlined text-white text-[20px] font-bold">account_balance_wallet</span>
          </div>
          <h2 className="text-lg font-extrabold tracking-tight text-brand-evergreen">Alpha</h2>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-semibold transition-all hover:text-brand-evergreen ${
                isActive(link.path) ? 'text-brand-evergreen font-bold' : 'text-slate-500'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div>
          <Link 
            to="/contact" 
            className="bg-brand-evergreen text-white text-sm font-bold px-6 py-2.5 rounded-full hover:bg-brand-900 transition-all shadow-md active:scale-95 inline-block"
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
