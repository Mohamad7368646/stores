import { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "سارة أحمد",
    location: "الرياض، السعودية",
    rating: 5,
    text: "منتجات رائعة وجودة عالية! تجربة تسوق ممتازة وشحن سريع. أنصح الجميع بالتسوق من هنا.",
    image: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "مريم خالد",
    location: "دبي، الإمارات",
    rating: 5,
    text: "أفضل متجر للأزياء النسائية! الملابس مريحة وعصرية، والأسعار معقولة جداً.",
    image: "https://i.pravatar.cc/150?img=5"
  },
  {
    id: 3,
    name: "نور محمد",
    location: "القاهرة، مصر",
    rating: 5,
    text: "خدمة عملاء ممتازة! ساعدوني في اختيار المقاس المناسب، والمنتجات وصلت بحالة ممتازة.",
    image: "https://i.pravatar.cc/150?img=9"
  },
  {
    id: 4,
    name: "ليلى حسن",
    location: "بيروت، لبنان",
    rating: 5,
    text: "تشكيلة رائعة ومتنوعة! وجدت كل ما أحتاجه من ملابس وإكسسوارات بأسعار منافسة.",
    image: "https://i.pravatar.cc/150?img=10"
  }
];

const Testimonials = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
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
    <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50" data-testid="testimonials-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="testimonials-title">
            ماذا تقول عميلاتنا
          </h2>
          <p className="text-gray-600">آراء حقيقية من عميلاتنا الكريمات</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="embla__slide flex-[0_0_100%] min-w-0 px-4"
                  data-testid={`testimonial-${testimonial.id}`}
                >
                  <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative">
                    <Quote className="absolute top-6 left-6 text-pink-200" size={48} />
                    
                    <div className="flex flex-col items-center text-center relative z-10">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full mb-4 border-4 border-pink-200"
                      />
                      
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="fill-yellow-400 text-yellow-400" size={20} />
                        ))}
                      </div>

                      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                        "{testimonial.text}"
                      </p>

                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <p className="text-gray-500 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`transition-all rounded-full ${
                  index === selectedIndex
                    ? "bg-pink-500 w-8 h-3"
                    : "bg-pink-200 w-3 h-3 hover:bg-pink-300"
                }`}
                onClick={() => emblaApi?.scrollTo(index)}
                data-testid={`testimonial-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;