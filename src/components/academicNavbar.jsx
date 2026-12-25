import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, GraduationCap, BookOpen, 
  ChevronDown, LayoutDashboard, Globe, ShieldCheck 
} from 'lucide-react';

const AcademicNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Listen for scroll events to add a clean frosted glass layer effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile navigation drawer automatically on route mutation links
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Payments', path: '/academic/payment' },
    { name: 'Results', path: 'https://attasfiyah-portal.vercel.app' },
    { name: 'Receipts', path: 'https://attasfiyahfoundation.org/receipt/receipts' },
    { name: 'Management', path: 'https://attasfiyah-portal.vercel.app/pin' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-white/5 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Identity / Logo Unit */}
          <Link to="/" className="flex items-center gap-3 group select-none">
            <div className="w-10 h-10 bg-amber-500 text-slate-950 rounded-xl flex items-center justify-center font-bold shadow-md shadow-amber-500/10 group-hover:bg-amber-400 transition-colors shrink-0">
              <GraduationCap size={22} />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold uppercase tracking-wider text-xs sm:text-sm font-sans leading-tight group-hover:text-amber-400 transition-colors">
                At-Tasfiyah
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-400 tracking-tight font-light font-sans truncate max-w-[200px] sm:max-w-none">
              for Classical Arabic & Qur'an Sciences Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Link Arrays */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive 
                      ? 'bg-white/10 text-amber-400 border border-white/10 shadow-inner' 
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Action Call / Admin Core Entry Access Node */}
          <div className="hidden lg:flex items-center gap-3">
            <Link 
              to="https://attasfiyah-portal.vercel.app/" 
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-slate-950 font-bold text-xs text-white uppercase tracking-widest px-5 py-2.5 rounded-xl shadow-md shadow-amber-500/5 transition-all duration-200 transform active:scale-95 border border-amber-400/20"
            >
              <LayoutDashboard size={14} /> Student Portal
            </Link>
          </div>

          {/* Responsive Mobile Hamburg Trigger Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors border border-transparent hover:border-white/10"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open system menu view</span>
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE RESPONSIVE DRAWER OVERLAY VIEWPORT                                 */}
      {/* ========================================================================= */}
      <div 
        className={`lg:hidden transition-all duration-300 ease-in-out border-b border-slate-900 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible'
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-4 pb-6 bg-slate-950/98 backdrop-blur-lg space-y-2 mt-2">
          
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 px-3 mb-2">
            Navigation Map Core
          </div>

          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-colors ${
                  isActive 
                    ? 'bg-white/10 text-amber-400 border border-white/5' 
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                <span className="text-[10px] opacity-30">//</span>
              </Link>
            );
          })}

          <div className="h-px bg-slate-900 my-4 mx-3"></div>

          {/* Mobile CTA Direct Link Input */}
          <div className="pt-2 px-1">
            <Link
              to="/portal/dashboard"
              className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl shadow-lg shadow-amber-500/5 transition-colors"
            >
              <LayoutDashboard size={14} /> Access Student Portal
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default AcademicNavbar;