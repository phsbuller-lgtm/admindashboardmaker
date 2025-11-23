import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import hero images
import khewraMine from "@assets/Screenshot 2025-11-05 181022_1763870717136.jpg";
import saltCave from "@assets/Screenshot 2025-11-05 165618_1763870588888.jpg";
import drAbdulWorkers from "@assets/DSC_9587_1763870901531.jpg";
import saltCrystals from "@assets/Screenshot 2025-11-05 192338_1763870967925.jpg";
import mineInterior from "@assets/Screenshot 2025-11-05 185441_1763870750322.jpg";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  cta?: {
    text: string;
    href: string;
  };
}

const slides: Slide[] = [
  {
    image: khewraMine,
    title: "Khewra's Ancient Heritage",
    subtitle: "Sourced from Pakistan's legendary 500-million-year-old salt mines",
    cta: {
      text: "Explore Our Story",
      href: "/pmdc-partnership"
    }
  },
  {
    image: saltCave,
    title: "Pure Himalayan Pink Salt",
    subtitle: "84+ essential minerals for your health and wellness",
    cta: {
      text: "Shop Products",
      href: "/products"
    }
  },
  {
    image: drAbdulWorkers,
    title: "Supporting 1000+ Miners",
    subtitle: "Bringing Khewra's heritage to the world with integrity",
    cta: {
      text: "Meet Our Team",
      href: "/team"
    }
  },
  {
    image: saltCrystals,
    title: "Premium Quality Guaranteed",
    subtitle: "PMDC certified authentic Himalayan salt products",
    cta: {
      text: "View Products",
      href: "/products"
    }
  },
  {
    image: mineInterior,
    title: "Halotherapy Wellness",
    subtitle: "Experience the healing power of salt therapy in San Francisco",
    cta: {
      text: "Learn More",
      href: "/halotherapy"
    }
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [currentSlide, isTransitioning]);

  // Auto-play functionality
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section 
      className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      data-testid="hero-slider"
    >
      {/* Slides Container */}
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-105 z-0"
            }`}
            data-testid={`slide-${index}`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
              {/* Premium gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
            </div>

            {/* Content */}
            <div className="relative z-20 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl mx-auto text-center text-white">
                <h1 
                  className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-2xl transition-all duration-700 ${
                    index === currentSlide 
                      ? "translate-y-0 opacity-100" 
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    textShadow: '0 10px 30px rgba(0,0,0,0.8)',
                    transitionDelay: '200ms'
                  }}
                  data-testid={`text-slide-title-${index}`}
                >
                  {slide.title}
                </h1>
                <p 
                  className={`text-xl md:text-2xl lg:text-3xl text-white/95 font-light mb-8 drop-shadow-lg transition-all duration-700 ${
                    index === currentSlide 
                      ? "translate-y-0 opacity-100" 
                      : "translate-y-8 opacity-0"
                  }`}
                  style={{
                    transitionDelay: '400ms'
                  }}
                  data-testid={`text-slide-subtitle-${index}`}
                >
                  {slide.subtitle}
                </p>
                {slide.cta && (
                  <div
                    className={`transition-all duration-700 ${
                      index === currentSlide 
                        ? "translate-y-0 opacity-100" 
                        : "translate-y-8 opacity-0"
                    }`}
                    style={{
                      transitionDelay: '600ms'
                    }}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-white/10 text-white border-white/30 backdrop-blur-md hover:bg-white/20 text-lg px-8 py-6"
                      onClick={() => window.location.href = slide.cta!.href}
                      data-testid={`button-slide-cta-${index}`}
                    >
                      {slide.cta.text}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <div className="h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between pointer-events-none">
          <Button
            size="icon"
            variant="ghost"
            className="pointer-events-auto h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            onClick={prevSlide}
            disabled={isTransitioning}
            data-testid="button-prev-slide"
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="pointer-events-auto h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            onClick={nextSlide}
            disabled={isTransitioning}
            data-testid="button-next-slide"
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
          </Button>
        </div>
      </div>

      {/* Slide Indicators (Dots) */}
      <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center gap-3 px-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            disabled={isTransitioning}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-12 h-3 bg-white"
                : "w-3 h-3 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            data-testid={`button-indicator-${index}`}
          />
        ))}
      </div>

      {/* Pause Indicator */}
      {isPaused && (
        <div className="absolute top-4 right-4 z-30 bg-black/50 backdrop-blur-sm text-white text-sm px-3 py-1 rounded-full">
          Paused
        </div>
      )}
    </section>
  );
}
