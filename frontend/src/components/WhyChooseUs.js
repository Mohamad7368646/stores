import { Truck, RotateCcw, Shield, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "شحن مجاني",
    description: "لجميع الطلبات فوق $100",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: RotateCcw,
    title: "إرجاع سهل",
    description: "إرجاع مجاني خلال 30 يوم",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Shield,
    title: "دفع آمن",
    description: "معاملات مشفرة 100%",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Headphones,
    title: "دعم 24/7",
    description: "فريق متواجد دائماً",
    color: "from-green-500 to-emerald-500"
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-gray-50" data-testid="why-choose-us-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="why-choose-us-title">
            لماذا تختارينا؟
          </h2>
          <p className="text-gray-600">نقدم لك أفضل تجربة تسوق إلكترونية</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group"
                data-testid={`feature-${index}`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;