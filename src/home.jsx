import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  BookOpen, Users, Award, Heart, Sprout, ShieldCheck, 
  Landmark, User, Briefcase, ArrowRight, GraduationCap, 
  Coins, Milestone, Globe, Building2, ChevronLeft, ChevronRight,
  Maximize2, X, Presentation,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Slide from './components/slides';
import MediaSlidesPage from './components/mediaslide';

const Home = () => {
  // Array pointing directly to assets in your public/ folder
  const navigate = useNavigate();
  const slides = [
    { url: "/IMG-20260603-WA0000.jpg", alt: "At-Tasfiyah Community Outreach & Field Operations" },
    { url: "/IMG-20260603-WA0001.jpg", alt: "Educational Empowerment & Arabic Sciences Session" },
    { url: "/IMG-20260603-WA0002.jpg", alt: "Humanitarian Distribution & Relief Network" },
    { url: "/IMG-20260603-WA0003.jpg", alt: "Agricultural Value-Chain & Sustainability Training" },
    { url: "/IMG-20260603-WA0004.jpg", alt: "Institutional Board Strategy Meeting" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Auto Slider Interval (Clears and pauses when lightbox is active)
  useEffect(() => {
    if (isLightboxOpen) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, isLightboxOpen]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };

  // Global Keyboard Event Handlers for Fullscreen View Mode
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, currentIndex]);

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900 overflow-x-hidden">
      
      {/* ========================================================================= */}
      {/* MAIN HERO VIEWPORT BANNER                                                 */}
      {/* ========================================================================= */}
      <section 
        onClick={() => setIsLightboxOpen(true)}
        className="relative bg-blue-950 py-20 md:py-32 px-4 min-h-[80vh] md:min-h-[85vh] cursor-pointer group/hero overflow-hidden flex items-center select-none"
      >
        {/* Render Carousel Background Elements */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-700 ease-in-out ${
              index === currentIndex ? "opacity-40 md:opacity-30 scale-100 md:scale-105" : "opacity-0 pointer-events-none"
            }`}
            style={{ backgroundImage: `url('${slide.url}')` }}
            aria-label={slide.alt}
          />
        ))}

        {/* Backdrop Visual Masking Layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/80 to-blue-950/50 z-1 pointer-events-none"></div>
        <div className="absolute inset-0 opacity-5 md:opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')] z-1"></div>
        
        {/* Interactive Desktop Hover HUD Indicator */}
        <div className="absolute inset-0 z-2 bg-blue-950/10 opacity-0 group-hover/hero:opacity-100 transition-opacity flex items-start justify-end p-6 pointer-events-none">
          <span className="hidden md:flex bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-xl text-xs font-medium tracking-wide items-center gap-2 border border-white/10 scale-95 group-hover/hero:scale-100 transition-all shadow-lg">
            <Maximize2 size={14} className="text-amber-400" /> Click Anywhere to View Full Image
          </span>
        </div>

        {/* Central Core Marketing Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
          <span className="text-amber-400 font-bold tracking-widest text-[10px] sm:text-sm uppercase block mb-3 bg-amber-400/10 px-3 sm:px-4 py-1 rounded-full w-max mx-auto border border-amber-400/20">
            RC: 7252388
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight uppercase tracking-tight drop-shadow-md px-2">
            At-Tasfiyah Islamic International Foundation
          </h2>
          <p className="text-sm sm:text-base md:text-xl text-blue-100 mb-8 md:mb-10 font-light leading-relaxed max-w-3xl mx-auto drop-shadow-sm px-4">
            Unlocking the most precious resources of all human potentials through education, training, services provisions, research, and community development to achieve prosperity today and a better tomorrow.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4 max-w-xs sm:max-w-none mx-auto" onClick={(e) => e.stopPropagation()}>
            <Link to="/academic" className="w-full sm:w-auto bg-amber-500 text-white px-6 md:px-10 py-3.5 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-amber-600 transition text-center shadow-lg z-20">
              Go to Academy
            </Link>
            <Link 
              to="/vision" 
              className="bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition flex items-center justify-center"
            >
              Our Vision
            </Link>
          </div>
        </div>

        {/* Left/Right Deck Controls (Desktop Only) */}
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 text-white border border-white/10 items-center justify-center backdrop-blur-sm transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 hover:bg-black/60 text-white border border-white/10 items-center justify-center backdrop-blur-sm transition-all"
        >
          <ChevronRight size={24} />
        </button>

        {/* Pagination indicator Deck */}
        <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2" onClick={(e) => e.stopPropagation()}>
          {slides.map((_, slideIndex) => (
            <button
              key={slideIndex}
              onClick={() => goToSlide(slideIndex)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === slideIndex ? "w-6 bg-amber-500" : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* PORTAL OVERLAY CONTAINER (Injected directly onto document.body)            */}
      {/* ========================================================================= */}
      {isLightboxOpen && createPortal(
        <div 
          className="fixed inset-0 bg-black z-[99999] flex flex-col justify-between p-4 md:p-8 select-none"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Centered Dynamic Frame Canvas */}
          <div className="absolute inset-0 z-0 flex items-center justify-center p-4 md:p-16">
            <img 
              src={slides[currentIndex].url} 
              alt={slides[currentIndex].alt} 
              className="max-w-full max-h-full object-contain rounded-md shadow-2xl transition-all duration-300"
              onClick={(e) => e.stopPropagation()} 
            />
          </div>

          {/* Top Control Overlay Deck Bar */}
          <div className="relative w-full flex items-center justify-between text-white z-10 bg-gradient-to-b from-black/90 to-transparent p-4 rounded-xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-left pr-4">
              <p className="text-amber-400 text-xs font-bold uppercase tracking-widest font-mono">
                Image Preview ({currentIndex + 1} / {slides.length})
              </p>
              <p className="text-stone-200 text-xs sm:text-sm font-medium mt-0.5 line-clamp-1 max-w-xl md:max-w-3xl">
                {slides[currentIndex].alt}
              </p>
            </div>
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all border border-white/5 active:scale-95 shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Desktop Interceptors */}
          <button 
            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
            className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:flex w-14 h-14 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white items-center justify-center transition-all z-10"
          >
            <ChevronLeft size={28} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
            className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex w-14 h-14 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white items-center justify-center transition-all z-10"
          >
            <ChevronRight size={28} />
          </button>

          {/* Bottom Controls / Mobile Interaction Matrix Block */}
          <div className="relative w-full flex flex-col items-center gap-4 z-10 pb-2 bg-gradient-to-t from-black/90 to-transparent p-4 rounded-xl mt-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex md:hidden items-center justify-center gap-6 w-full">
              <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/10">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/10">
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Thumbnail Nav Deck */}
            <div className="flex items-center justify-center gap-2 overflow-x-auto max-w-full px-4 py-1">
              {slides.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-cover bg-center border-2 transition-all shrink-0 ${
                    currentIndex === idx ? "border-amber-500 scale-105 shadow-lg" : "border-white/20 opacity-40 hover:opacity-80"
                  }`}
                  style={{ backgroundImage: `url('${thumb.url}')` }}
                />
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* CORPORATE INFORMATION SECTION CONTENT                                     */}
      {/* ========================================================================= */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-blue-800 font-bold uppercase tracking-widest text-sm mb-4">Introduction</h3>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Extending Integrated Services Regardless of Sect, Race, or Gender</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Incorporated in 2023 in Life-Camp, Abuja, AIIF operates in partnership with local and international donor agencies, governments, and project sponsors to fight the pestilent circumstances bedeviling humanity.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link to="/mission" className="group border-l-4 border-amber-500 pl-4 py-2 hover:bg-amber-50 transition-colors">
                  <h4 className="font-bold text-blue-900 group-hover:text-amber-700 flex items-center gap-2">
                    Mission <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-sm text-gray-500 italic">"Providing effective educational, humanitarian, and sustainable projects as a catalyst for national transformational development"</p>
                </Link>
                
                <Link to="/vision" className="group border-l-4 border-blue-700 pl-4 py-2 hover:bg-blue-50 transition-colors">
                  <h4 className="font-bold text-blue-900 group-hover:text-blue-700 flex items-center gap-2">
                    Vision <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-sm text-gray-500 italic">"To be one of the best integrated and humanitarian centers that positively impacts fellow citizens and humanity at large"</p>
                </Link>
              </div>
            </div>

            <div className="bg-stone-100 p-8 rounded-3xl border border-stone-200">
              <h3 className="text-xl font-bold text-blue-900 mb-6">Our Philosophy</h3>
              <ul className="space-y-4">
                {[
                  "Developing human beings spiritually, physically, mentally, and emotionally.",
                  "Maintenance of social stability and equilibrium across the society.",
                  "Uncompromising adherence to integrity, accountability, sincerity, and excellence.",
                  "Absolute transparency and professional responsibility to our valued donors.",
                  "Openness to creative ideas that drive systematic change for sustainable solutions."
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <ShieldCheck className="text-blue-700 shrink-0 mt-0.5" size={18} /> <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <div className="py-12 flex justify-center items-center">
  <button 
    onClick={() => navigate('/media')}
    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-900 border border-stone-200 rounded-full font-bold shadow-lg hover:shadow-xl hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-1"
  >
    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-900 flex items-center justify-center group-hover:bg-blue-900 group-hover:text-white transition-colors">
      <Presentation size={16} />
    </div>
    <span className="uppercase tracking-widest text-xs">View Full Media Gallery</span>
    <ArrowRight size={16} className="text-stone-400 group-hover:text-blue-600 transition-colors" />
  </button>
</div>
      <MediaSlidesPage/>

      {/* Action Framework Vectors */}
      <section id="programs" className="py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-blue-950">Institutional & Humanitarian Frameworks</h2>
            <div className="h-1.5 w-20 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-2xl flex items-center justify-center mb-6">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-950">Education & Enlightenment</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>• Noble Qur'an Programs </li>
                <li>• Classical Arabic Language Programs </li>
                <li>• Islamic Studies, Morals, & Ethics </li>
                <li>• Conventional School & Vocational Curriculums </li>
                <li>• Public Lectures, Workshops, & Academic Seminars </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center mb-6">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-950">Humanitarian Aid</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>• Crisis & Social Relief Deployments </li>
                <li>• Ramadan Seasonal Feeding & Food Distribution </li>
                <li>• Almajiri & Out-of-School Children Re-integration </li>
                <li>• Healthcare Outreach & Essential Medical Services </li>
                <li>• Systematic Zakaat & Targeted Charity Management </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mb-6">
                <Sprout size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-blue-950">Economic Sustainability</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>• Strategic Business & Financial Literacy Classes </li>
                <li>• Modern & Traditional Agriculture Acceleration </li>
                <li>• Poultry, Animal, & Advanced Food Production  </li>
                <li>• Youth Capacity Building & Empowerment </li>
                <li>• Technical Entrepreneurship & Skill Acquisitions </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Strategic Visionary Mapping Block */}
      <section id="goals" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-blue-950 mb-8">Strategic Project Goals</h2>
              <div className="space-y-4">
                {[
                  "Integrated Conventional Academy (Nursery to University) ",
                  "World-class Islamic School & Islamic Civilization Orientation Center ",
                  "I.C.T. Entrepreneurial & Vocational Empowerment Hub ",
                  "Establishment of Integrated Congregational Jumu'ah Masajid ",
                  "Agricultural Value-Chain Addition & Extension Outposts ",
                  "Sustainable Media & Telecom Ventures Leveraging Technology "
                ].map((goal, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl border border-stone-100">
                    <Milestone className="text-amber-500 shrink-0" size={22} />
                    <span className="font-semibold text-blue-900 text-sm">{goal}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link 
              to="/aims" 
              className="md:w-1/2 bg-gradient-to-br from-blue-900 to-slate-900 p-12 rounded-[3rem] text-white group hover:from-blue-800 hover:to-slate-800 transition-all shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-6 group-hover:text-amber-400 flex items-center gap-3 transition-colors">
                Our Institutional Aim <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </h3>
              <p className="mb-6 opacity-90 leading-relaxed text-sm">
                To build educational assets, coordinate with public agencies, establish water projects, manage community clinics, and provide humanitarian infrastructure to optimize capabilities.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-amber-400 shrink-0">
                    <Coins size={18} />
                  </div>
                  <span className="text-sm font-medium">Sponsoring orphans, widows, and needy families </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-amber-400 shrink-0">
                    <Globe size={18} />
                  </div>
                  <span className="text-sm font-medium">Developing creative leadership potentials across local and global lines </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold text-amber-400 shrink-0">
                    <Building2 size={18} />
                  </div>
                  <span className="text-sm font-medium">Broadcasting research and values through specialized media networks </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
      {/* ========================================================================= */}
      {/* EXECUTIVE ORGANOGRAM BLOCK (Names removed, strictly matching positions)  */}
      {/* ========================================================================= */}
      <section className="py-20 bg-stone-50 border-y border-stone-200 text-center">
        <div className="max-w-4xl mx-auto px-6 mb-12">
          <h2 className="text-3xl font-bold text-blue-950 mb-3">Administrative Management Structure</h2>
          <p className="text-gray-500 text-sm">Click any branch down to review official appointments, trust indices, and field directives.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { role: "Board of Trustees", desc: "Supreme Legislative & Financial Oversight Council", icon: <Landmark /> },
            { role: "Director (Salisu Ibrahim Zallaki)", desc: "Chief Operations Officer & Strategy Implementer", icon: <User /> },
            { role: "Secretary (Abdullahi Rabiu)", desc: "Corporate Communications, Governance, & Records", icon: <Briefcase /> }
          ].map((item, i) => (
            <Link to="/organogram" key={i} className="bg-white p-8 rounded-2xl border border-stone-200 hover:border-blue-500 hover:shadow-md transition group text-left flex flex-col justify-between">
              <div>
                <div className="text-blue-800 mb-4 group-hover:scale-110 transition-transform w-max">{item.icon}</div>
                <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors mb-1">{item.role}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                View Council Profile <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;