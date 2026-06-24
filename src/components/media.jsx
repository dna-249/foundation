import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, Image as ImageIcon, Filter, Maximize2, 
  ChevronLeft, ChevronRight, X, Calendar, MapPin, 
  Compass, Eye, Sparkles, Search, Download, Share2,
  BookOpen, HelpCircle, Heart, Info, ArrowLeft, Play, Pause
} from 'lucide-react';

const MediaPage = () => {
  const mediaItems = [
    {
      id: 1,
      src: "/IMG-20260603-WA0000.jpg",
      title: "Main Academy Campus Study Center",
      category: "campus",
      categoryLabel: "Campus & Infrastructure",
      date: "June 2026",
      location: "Abuja HQ Study Complex",
      desc: "Our structural study facilities and primary administrative center hosting physical study wings and libraries.",
      aspect: "landscape"
    },
    {
      id: 2,
      src: "/IMG-20260603-WA0001.jpg",
      title: "Education & Cultural Core Vision Council",
      category: "academy",
      categoryLabel: "Academic Sessions",
      date: "May 2026",
      location: "Abuja Executive Chambers",
      desc: "Scholars, directors, and administrators setting strategic planning and academic policy milestones.",
      aspect: "landscape"
    },
    {
      id: 3,
      src: "/IMG-20260603-WA0002.jpg",
      title: "Hifzh Recitation Hall Activities",
      category: "academy",
      categoryLabel: "Academic Sessions",
      date: "June 2026",
      location: "AQSA Academy Hall",
      desc: "Students practicing traditional recitation, masters phonetics, and sacred text preservation frameworks.",
      aspect: "landscape"
    },
    {
      id: 4,
      src: "/IMG-20260603-WA0003.jpg",
      title: "Classical Arabic Grammar Seminar",
      category: "seminars",
      categoryLabel: "Seminars & Events",
      date: "April 2026",
      location: "Conference Hall B",
      desc: "Specialized lecture sessions on Arabic syntax (Nahw), morphology (Sarf), and literary integration models.",
      aspect: "landscape"
    },
    {
      id: 5,
      src: "/IMG-20260603-WA0004.jpg",
      title: "Vocational Skills Development Labs",
      category: "outreach",
      categoryLabel: "Outreach & Extensions",
      date: "May 2026",
      location: "Digital ICT Hub Center",
      desc: "Bridging empirical sciences with technology through interactive software coding and web development bootcamps.",
      aspect: "landscape"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Media Archives' },
    { id: 'academy', label: 'Academic Sessions' },
    { id: 'campus', label: 'Campus Infrastructure' },
    { id: 'seminars', label: 'Seminars & Events' },
    { id: 'outreach', label: 'Outreach & Extensions' }
  ];

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hoveredItemId, setHoveredItemId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Carousel specific states
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const autoPlayRef = useRef(null);

  // Handle slideshow auto-rotation loop
  useEffect(() => {
    if (isPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
      }, 5000); // Transitions slides every 5 seconds
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPlaying, mediaItems.length]);

  // Handle global keyboard listeners for Lightbox overlays
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext(e);
      if (e.key === 'ArrowLeft') showPrev(e);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Filtering filter entries dynamically
  const filteredItems = mediaItems.filter(item => {
    const matchesCategory = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const showPrev = (e) => {
    e?.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleShare = (e, item) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}${item.src}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1));
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-slate-900 pt-24 pb-24 antialiased selection:bg-amber-500 selection:text-slate-950">
      
      {/* ========================================================================= */}
      {/* TOP FEATURED SLIDESHOW CAROUSEL                                           */}
      {/* ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[550px] w-full rounded-[2rem] overflow-hidden bg-slate-950 shadow-2xl border border-stone-200/50 group">
          
          {/* Inner Images Track */}
          {mediaItems.map((slide, idx) => (
            <div 
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Image Frame */}
              <img 
                src={slide.src} 
                alt={slide.title}
                className="w-full h-full object-cover scale-100 group-hover:scale-102 transition-transform duration-10000 ease-linear"
              />
              {/* Radial gradient backing overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>
              
              {/* Dynamic Animated Content Cards */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 lg:p-14 text-white z-20 flex flex-col justify-end">
                <div className="max-w-3xl space-y-2 sm:space-y-4">
                  <span className="text-amber-400 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-amber-500/10 border border-amber-400/25 px-2.5 py-1 rounded-lg w-max block">
                    {slide.categoryLabel}
                  </span>
                  <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-2xl hidden sm:block">
                    {slide.desc}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-[10px] sm:text-xs text-stone-400 font-medium pt-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-amber-500" />
                      <span>{slide.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-amber-500" />
                      <span>{slide.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Interactive Navigation Controller Anchors */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/30 hover:bg-slate-950/60 text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 shadow-lg"
            title="Previous Slide"
          >
            <ChevronLeft size={20} className="sm:size-24" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-950/30 hover:bg-slate-950/60 text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100 shadow-lg"
            title="Next Slide"
          >
            <ChevronRight size={20} className="sm:size-24" />
          </button>

          {/* Autoplay Play/Pause Toggle Indicator */}
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-slate-950/40 hover:bg-slate-950/75 text-white flex items-center justify-center backdrop-blur-md border border-white/10 transition-colors"
            title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
          </button>

          {/* Indicator Pagination Dots */}
          <div className="absolute bottom-4 sm:bottom-6 right-6 sm:right-10 z-20 flex items-center gap-2">
            {mediaItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'w-6 sm:w-8 bg-amber-500' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* PAGE INTRO HEADER SECTION                                                 */}
        {/* ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-500/20 shadow-sm">
            <Camera size={24} className="text-amber-700" />
          </div>
          <span className="text-amber-700 text-xs font-mono font-bold uppercase tracking-widest block mb-1">Visual History</span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 uppercase">
            Academy Media Library
          </h1>
          <p className="text-sm sm:text-base text-gray-500 mt-2.5 leading-relaxed">
            Exploring visual milestones of student sessions, regional outreach programs, ongoing physical construction developments, and classical preservation frameworks.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* CONTROLLER BAR: SEARCH INPUT & CATEGORY FILTER NAVIGATION                 */}
        {/* ========================================================================= */}
        <div className="bg-white p-4 rounded-3xl border border-stone-200/85 shadow-md shadow-stone-200/20 mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Category Pill Filters */}
          <div className="flex flex-wrap gap-1.5 shrink-0 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveFilter(cat.id);
                    setSearchQuery('');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border shrink-0 ${
                    isActive 
                      ? 'bg-slate-950 text-white border-slate-950 shadow-sm shadow-slate-950/10' 
                      : 'bg-stone-50/50 text-slate-600 border-stone-200/80 hover:bg-stone-100 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Real-time Filter Search Input */}
          <div className="relative w-full md:max-w-xs">
            <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={15} />
            </div>
            <input 
              type="text"
              placeholder="Search archives..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm border border-stone-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/25 bg-stone-50/40 transition-all font-medium placeholder:text-gray-400"
            />
          </div>

        </div>

        {/* ========================================================================= */}
        {/* RESPONSIVE FLUID MEDIA GALLERY GRID LAYOUT                                */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id}
              className="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              onMouseEnter={() => setHoveredItemId(item.id)}
              onMouseLeave={() => setHoveredItemId(null)}
            >
              
              {/* Media Picture Frame Container */}
              <div 
                onClick={() => openLightbox(idx)}
                className="relative aspect-[4/3] bg-stone-900 overflow-hidden cursor-pointer shrink-0"
              >
                <img 
                  src={item.src} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `https://placehold.co/800x600/1e293b/fbbf24?text=${encodeURIComponent(item.title)}`;
                  }}
                />
                
                {/* Frosted Layer Mask Overlays */}
                <div className={`absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] flex items-center justify-center transition-all duration-300 ${
                  hoveredItemId === item.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye size={18} />
                  </div>
                </div>

                {/* Categorization Tag corner badges */}
                <span className="absolute top-4 left-4 text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase text-slate-900 bg-white border border-stone-200/80 px-2.5 py-1 rounded-lg shadow-sm">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Information & Text meta content wrapper */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug group-hover:text-amber-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Card Meta footer elements */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-[10px] sm:text-[11px] text-gray-400 font-medium">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} className="text-slate-400" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} className="text-slate-400 truncate" />
                    <span className="truncate max-w-[120px]">{item.location}</span>
                  </div>
                  
                  {/* Share image link trigger */}
                  <button 
                    onClick={(e) => handleShare(e, item)}
                    className="p-1.5 hover:bg-stone-100 text-slate-400 hover:text-slate-700 rounded-lg transition-colors border border-transparent hover:border-stone-200"
                    title="Copy photo URL"
                  >
                    {copiedId === item.id ? (
                      <span className="text-[9px] text-emerald-600 font-mono font-bold">COPIED</span>
                    ) : (
                      <Share2 size={13} />
                    )}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* ========================================================================= */}
        {/* FALLBACK VIEWPORT CONTAINER ON ZERO QUERY ENTRIES                         */}
        {/* ========================================================================= */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 shadow-inner max-w-2xl mx-auto">
            <ImageIcon size={48} className="text-slate-300 mx-auto mb-4" />
            <h3 className="font-bold text-slate-900 text-lg">No media archives found</h3>
            <p className="text-xs text-gray-400 mt-1">We are constantly uploading and archiving files from academic classes.</p>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* PREMIUM MODAL VIEW LIGHTBOX VIEWPORT                                      */}
      {/* ========================================================================= */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 bg-slate-950/98 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Close Action Trigger */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-stone-400 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors border border-white/10"
            title="Close Viewer (ESC)"
          >
            <X size={20} />
          </button>

          {/* Navigation Controllers Left */}
          <button 
            onClick={showPrev}
            className="absolute left-4 sm:left-6 text-stone-400 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors border border-white/10"
            title="Previous Image (Left Arrow)"
          >
            <ChevronLeft size={24} />
          </button>

          {/* core focused viewport block */}
          <div 
            className="w-full max-w-4xl max-h-[85vh] flex flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()} // Prevents event bubbling to modal backing mask
          >
            <div className="relative w-full aspect-[4/3] max-h-[70vh] bg-stone-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src={filteredItems[lightboxIndex].src} 
                alt={filteredItems[lightboxIndex].title}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = `https://placehold.co/1200x900/1e293b/fbbf24?text=${encodeURIComponent(filteredItems[lightboxIndex].title)}`;
                }}
              />
            </div>
            
            {/* Context descriptions and markers inside Lightbox */}
            <div className="text-center text-white px-4 max-w-2xl">
              <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase font-mono block mb-1">
                {filteredItems[lightboxIndex].categoryLabel}
              </span>
              <h4 className="font-bold text-lg sm:text-xl">{filteredItems[lightboxIndex].title}</h4>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">{filteredItems[lightboxIndex].desc}</p>
              
              <div className="mt-3 flex items-center justify-center gap-4 text-[10px] sm:text-[11px] text-stone-500 font-mono">
                <span>{filteredItems[lightboxIndex].date}</span>
                <span>•</span>
                <span>{filteredItems[lightboxIndex].location}</span>
                <span>•</span>
                <span>{lightboxIndex + 1} of {filteredItems.length}</span>
              </div>
            </div>
          </div>

          {/* Navigation Controllers Right */}
          <button 
            onClick={showNext}
            className="absolute right-4 sm:right-6 text-stone-400 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors border border-white/10"
            title="Next Image (Right Arrow)"
          >
            <ChevronRight size={24} />
          </button>

        </div>
      )}

    </div>
  );
};

export default MediaPage;