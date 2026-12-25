import React, { useState, useEffect, useRef } from 'react';
import { useInRouterContext, MemoryRouter,useNavigate } from 'react-router-dom';

const MediaSlidesPage = () => {
  const baseSlides = [
    { id: 1, src: "/IMG-20260603-WA0000.jpg" },
    { id: 2, src: "/IMG-20260603-WA0001.jpg" },
    { id: 3, src: "/IMG-20260603-WA0002.jpg" },
    { id: 4, src: "/IMG-20260603-WA0003.jpg" },
    { id: 5, src: "/IMG-20260603-WA0004.jpg" }
  ];
  const navigate = useNavigate();

  // Tripling the base slides as requested
  const slides = [...baseSlides, ...baseSlides, ...baseSlides].map((slide, i) => ({ 
    ...slide, 
    id: i + 1 
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const slideDuration = 4000; 
  const progressIntervalRef = useRef(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = setInterval(nextSlide, slideDuration);
    return () => clearInterval(progressIntervalRef.current);
  }, [currentIndex]);

  const getVisibleSlides = () => {
    const len = slides.length;
    return [
      { ...slides[(currentIndex - 2 + len) % len], position: 'far-left' },
      { ...slides[(currentIndex - 1 + len) % len], position: 'left' },
      { ...slides[currentIndex], position: 'center' },
      { ...slides[(currentIndex + 1) % len], position: 'right' },
      { ...slides[(currentIndex + 2) % len], position: 'far-right' }
    ];
  };

  const renderContent = () => {
    const visibleSlides = getVisibleSlides();

    return (
      <div className="w-screen h-[50vh] bg-transparent overflow-hidden flex items-center justify-center">
        {/* Transparent container with zero padding */}
        <div className="flex items-center justify-center w-full h-[200px]">
          {visibleSlides.map((slide, idx) => {
            const isCenter = slide.position === 'center';
            
            // Adjusted sizing for better mobile prominence
            const sizeClass = isCenter 
              ? 'w-[100%] h-[50vh] sm:w-[100%] h-[20vh]' 
              : 'w-[100%] h-[50vh] sm:w-[100%] h-[20vh] opacity-40';

            return (
              <div 
                key={`${slide.id}-${idx}`}
                className={`relative transition-all duration-700 ease-in-out ${sizeClass} shrink-0 overflow-hidden rounded-2xl`}
              >
                <img 
                  src={slide.src} 
                  alt=""
                  onClick={() => navigate('/media')}
                  className="w-full m-1.5 h-full object-cover select-none pointer-events-none"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `https://placehold.co/1200x900/000000/ffffff?text=Photo`;
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const inRouter = useInRouterContext();
  if (!inRouter) {
    return <MemoryRouter>{renderContent()}</MemoryRouter>;
  }

  return renderContent();
};

export default MediaSlidesPage;