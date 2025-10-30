import { Shield, Lock, CreditCard, CheckCircle } from "lucide-react";

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "دفع آمن 100%",
      description: "معاملات مشفرة SSL"
    },
    {
      icon: Lock,
      title: "حماية البيانات",
      description: "معلوماتك محمية بالكامل"
    },
    {
      icon: CreditCard,
      title: "طرق دفع متعددة",
      description: "Visa, Mastercard, PayPal"
    },
    {
      icon: CheckCircle,
      title: "ضمان استرجاع المال",
      description: "30 يوم ضمان كامل"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6" data-testid="trust-badges">
      {badges.map((badge, index) => {
        const Icon = badge.icon;
        return (
          <div
            key={index}
            className="flex flex-col items-center text-center p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl"
            data-testid={`trust-badge-${index}`}
          >
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
              <Icon className="text-white" size={24} />
            </div>
            <h4 className="font-semibold text-sm mb-1">{badge.title}</h4>
            <p className="text-xs text-gray-600">{badge.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default TrustBadges;