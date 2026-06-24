import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, GraduationCap } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-950 text-white sticky top-0 z-50 border-b border-blue-900 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center font-bold text-white shadow-md group-hover:scale-105 transition-transform">
            <GraduationCap size={22} />
          </div>
          <div>
            <span className="font-bold tracking-tight text-lg block leading-none">AT-TASFIYAH</span>
            <span className="text-[10px] text-amber-400 font-semibold tracking-widest uppercase">Islamic International Foundation</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-blue-100">
          <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <Link to="/about" className="hover:text-amber-400 transition-colors">About Us</Link>
          <Link to="/program" className="hover:text-amber-400 transition-colors">Programs</Link>
          <Link to="/organogram" className="hover:text-amber-400 transition-colors">Management</Link>
          <Link to="/program" className="bg-amber-500 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-amber-600 transition shadow-md">Donate</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-blue-100 focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-980 border-t border-blue-900 px-6 py-6 space-y-4 text-base font-medium flex flex-col">
          <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-amber-400 transition-colors">Home</Link>
          <Link to="/vision" onClick={() => setIsOpen(false)} className="hover:text-amber-400 transition-colors">Vision & Mission</Link>
          <Link to="/program" onClick={() => setIsOpen(false)} className="hover:text-amber-400 transition-colors">Programs</Link>
          <Link to="/organogram" onClick={() => setIsOpen(false)} className="hover:text-amber-400 transition-colors">Management</Link>
          <Link to="/program" onClick={() => setIsOpen(false)} className="bg-amber-500 text-white px-5 py-3 rounded-xl font-bold text-center block">Donate</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;