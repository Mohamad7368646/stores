import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SpecialOffers = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600 relative overflow-hidden" data-testid="special-offers-section">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Clock size={20} />
            <span className="font-semibold">عرض لفترة محدودة</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="offer-title">
            خصم حتى 50% على مجموعة الربيع
          </h2>
          
          <p className="text-lg mb-8 text-white/90">
            لا تفوتي الفرصة! عرض خاص لفترة محدودة على أجمل قطع الموسم
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-8" data-testid="countdown-timer">
            {[
              { label: 'يوم', value: timeLeft.days },
              { label: 'ساعة', value: timeLeft.hours },
              { label: 'دقيقة', value: timeLeft.minutes },
              { label: 'ثانية', value: timeLeft.seconds }
            ].map((item, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-md rounded-xl p-4 min-w-[80px]">
                <div className="text-3xl font-bold mb-1" data-testid={`timer-${item.label}`}>
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-white/80">{item.label}</div>
              </div>
            ))}
          </div>

          <Link to="/products?sale=true">
            <Button className="bg-white text-pink-600 hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all" data-testid="shop-sale-button">
              تسوقي العروض الآن
              <ArrowRight className="mr-2" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;