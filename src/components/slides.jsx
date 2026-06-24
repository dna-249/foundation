import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Play, Pause, 
  Maximize2, Minimize2, ArrowLeft, RefreshCw
} from 'lucide-react';
import { Link, useInRouterContext, MemoryRouter } from 'react-router-dom';

const Slide = () => {
  const slides = [
    {
      id: 1,
      src: "/IMG-20260603-WA0000.jpg"
    },
    {
      id: 2,
      src: "/IMG-20260603-WA0001.jpg"
    },
    {
      id: 3,
      src: "/IMG-20260603-WA0002.jpg"
    },
    {
      id: 4,
      src: "/IMG-20260603-WA0003.jpg"
    },
    {
      id: 5,
      src: "/IMG-20260603-WA0004.jpg"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const slideDuration = 5000; 
  const progressIntervalRef = useRef(null);
  const slideshowContainerRef = useRef(null);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    setProgress(0);
  };

  const goToSlide = (idx) => {
    setCurrentIndex(idx);
    setProgress(0);
  };

  useEffect(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);

    if (isPlaying) {
      const step = 100 / (slideDuration / 100); 
      progressIntervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            nextSlide();
            return 0;
          }
          return prev + step;
        });
      }, 100);
    }

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (slideshowContainerRef.current.requestFullscreen) {
        slideshowContainerRef.current.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.addEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.changedTouches[0].screenX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    const threshold = 50; 
    if (diff > threshold) {
      nextSlide(); 
    } else if (diff < -threshold) {
      prevSlide(); 
    }
  };

  const renderContent = () => (
    <div 
      ref={slideshowContainerRef}
      className="min-h-screen text-white font-sans overflow-hidden select-none flex flex-col justify-between"
    >
      {/* Top Header Controls (Hidden visually, appears on subtle hover to keep screens entirely clean) */}
      <header className="absolute top-0 left-0 right-0 sm:p-6 flex items-center justify-between z-30 bg-gradient-to-b from-black/80 to-transparent opacity-40 hover:opacity-100 transition-opacity duration-300">
        <Link 
          to="/media" 
          className="p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all flex items-center justify-center border border-white/10 backdrop-blur-md"
          title="Return to gallery"
        >
          <ArrowLeft size={18} />
        </Link>

        <button
          onClick={toggleFullscreen}
          className="p-3 rounded-full bg-white/10 hover:bg-white/25 text-white border border-white/10 transition-all flex items-center justify-center backdrop-blur-md"
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </header>

      {/* Main Core Slides Frame */}
      <main 
        className="relative flex-grow flex items-center justify-center w-full h-full"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div 
              key={slide.id}
              className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-98 pointer-events-none z-0'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center p-0">
                <img 
                  src={slide.src} 
                  alt=""
                  className="max-w-full max-h-screen object-contain select-none pointer-events-none"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `https://placehold.co/1200x900/000000/ffffff?text=Slide+Photo+Unavailable`;
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Minimal Navigation Arrows (Only displays hover outlines) */}
        <button 
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 text-white/50 hover:text-white flex items-center justify-center backdrop-blur-sm border border-white/10 opacity-0 hover:opacity-100 md:group-hover:opacity-100 transition-all duration-300"
          title="Previous Image"
        >
          <ChevronLeft size={24} />
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/40 hover:bg-black/80 text-white/50 hover:text-white flex items-center justify-center backdrop-blur-sm border border-white/10 opacity-0 hover:opacity-100 md:group-hover:opacity-100 transition-all duration-300"
          title="Next Image"
        >
          <ChevronRight size={24} />
        </button>
      </main>

      {/* */}
      {/* Sleek Progress and Play Controls */}
      <footer className="absolute bottom-0 left-0 right-0 z-30 bg-gradient-to-t from-black/90 to-transparent pt-8 pb-6 px-6 opacity-30 hover:opacity-100 transition-opacity duration-300">
        <div className="max-w-4xl mx-auto mb-4 h-[2px] w-full bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-500 transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all border border-white/10"
            title={isPlaying ? "Pause Presentation" : "Play Presentation"}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
          </button>

          {/* Minimal Slide Dots Indicator */}
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6 bg-amber-500' : 'w-1.5 bg-white/40 hover:bg-white/80'
                  }`}
                  title={`Go to photo ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );

  const inRouter = useInRouterContext();
  if (!inRouter) {
    return (
      <MemoryRouter>
        {renderContent()}
      </MemoryRouter>
    );
  }

  return renderContent();
};

export default Slide;