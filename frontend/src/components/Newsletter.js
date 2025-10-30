import { useState } from "react";
import { Mail, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("الرجاء إدخال البريد الإلكتروني");
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("تم الاشتراك بنجاح! 🎉");
      setEmail("");
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 relative overflow-hidden" data-testid="newsletter-section">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-white">
            <Gift size={20} />
            <span className="font-semibold">احصلي على خصم 10%</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="newsletter-title">
            اشتركي في نشرتنا البريدية
          </h2>
          
          <p className="text-lg text-white/90 mb-8">
            كوني أول من يعرف بالعروض الخاصة والمنتجات الجديدة
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="email"
                  placeholder="أدخلي بريدك الإلكتروني"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pr-12 py-6 rounded-full bg-white text-gray-900 border-none"
                  data-testid="newsletter-email-input"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-6 rounded-full font-semibold whitespace-nowrap"
                data-testid="newsletter-submit-button"
              >
                {loading ? "جاري الاشتراك..." : "اشتركي الآن"}
              </Button>
            </div>
          </form>

          <p className="text-white/70 text-sm mt-4">
            لن نشارك بريدك الإلكتروني مع أي جهة خارجية
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;