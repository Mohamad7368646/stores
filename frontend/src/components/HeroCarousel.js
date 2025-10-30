import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWx8ZW58MHx8fHwxNzYxNzQwODI5fDA&ixlib=rb-4.1.0&q=85",
    title: "مجموعة الربيع الجديدة",
    subtitle: "اكتشفي أحدث صيحات الموضة العالمية"
  },
  {
    url: "https://images.unsplash.com/photo-1749036838879-e8ef99b902b7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGx1eHVyeSUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3NjE4MTQ0NDd8MA&ixlib=rb-4.1.0&q=85",
    title: "أسلوب حياة فاخر",
    subtitle: "تمتعي بإطلالة راقية تناسب شخصيتك"
  },
  {
    url: "https://images.unsplash.com/photo-1562151270-c7d22ceb586a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDB8fHx8MTc2MTgxNDQ1Mnww&ixlib=rb-4.1.0&q=85",
    title: "إطلالات صيفية مميزة",
    subtitle: "تألقي بألوان الصيف الزاهية"
  },
  {
    url: "https://images.unsplash.com/photo-1611042553484-d61f84d22784?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHw0fHxmYXNoaW9uJTIwbW9kZWx8ZW58MHx8fHwxNzYxNzQwODI5fDA&ixlib=rb-4.1.0&q=85",
    title: "الأناقة الكلاسيكية",
    subtitle: "قطع خالدة لا تخرج عن الموضة"
  },
  {
    url: "https://images.unsplash.com/photo-1701923180384-7b7761beaa5e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx3b21lbiUyMGx1eHVyeSUyMGxpZmVzdHlsZXxlbnwwfHx8fDE3NjE4MTQ0NDd8MA&ixlib=rb-4.1.0&q=85",
    title: "أزياء المدينة العصرية",
    subtitle: "إطلالات جريئة للمرأة العصرية"
  },
  {
    url: "https://images.unsplash.com/photo-1580478491436-fd6a937acc9e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxmYXNoaW9uJTIwZWRpdG9yaWFsfGVufDB8fHx8MTc2MTgxNDQ1Mnww&ixlib=rb-4.1.0&q=85",
    title: "قوة وثقة",
    subtitle: "أزياء العمل الأنيقة للمرأة الطموحة"
  }
];

const HeroCarousel = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      duration: 30
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <div className="relative overflow-hidden" data-testid="hero-carousel">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="embla__slide relative min-w-0 flex-[0_0_100%]"
              data-testid={`carousel-slide-${index}`}
            >
              <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
                {/* Image with overlay */}
                <div className="absolute inset-0">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
                </div>

                {/* Content */}
                <div className="relative h-full container mx-auto px-4 flex items-center">
                  <div className="max-w-2xl text-white">
                    <h2 
                      className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fadeIn"
                      style={{fontFamily: 'Playfair Display, serif'}}
                      data-testid="carousel-title"
                    >
                      {image.title}
                    </h2>
                    <p className="text-lg sm:text-xl mb-8 animate-fadeIn" data-testid="carousel-subtitle">
                      {image.subtitle}
                    </p>
                    <Button 
                      className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all animate-fadeIn"
                      onClick={() => window.location.href = '/products'}
                      data-testid="carousel-cta-button"
                    >
                      تسوقي الآن
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
        onClick={scrollPrev}
        data-testid="carousel-prev-button"
      >
        <ChevronLeft className="text-gray-800" size={24} />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 backdrop-blur-sm hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
        onClick={scrollNext}
        data-testid="carousel-next-button"
      >
        <ChevronRight className="text-gray-800" size={24} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2" data-testid="carousel-dots">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`transition-all rounded-full ${
              index === selectedIndex
                ? "bg-white w-8 h-3"
                : "bg-white/50 w-3 h-3 hover:bg-white/75"
            }`}
            onClick={() => scrollTo(index)}
            data-testid={`carousel-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;