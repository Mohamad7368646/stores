import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, MapPin, Phone, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import CheckoutProgress from "@/components/CheckoutProgress";
import TrustBadges from "@/components/TrustBadges";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const provinces = [
  "الرياض",
  "مكة المكرمة",
  "المدينة المنورة",
  "الشرقية",
  "عسير",
  "جازان",
  "تبوك",
  "حائل",
  "الحدود الشمالية",
  "القصيم",
  "نجران",
  "الباحة",
  "الجوف"
];

const CheckoutShipping = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchCart();
    // Pre-fill with user data
    if (user.name) setFullName(user.name);
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API}/cart`, { withCredentials: true });
      if (response.data.items.length === 0) {
        toast.error("السلة فارغة");
        navigate('/cart');
        return;
      }
      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const validateForm = () => {
    if (!fullName.trim()) {
      toast.error("الرجاء إدخال الاسم الكامل");
      return false;
    }
    if (!phone.trim() || phone.length < 9) {
      toast.error("الرجاء إدخال رقم هاتف صحيح (9 أرقام على الأقل)");
      return false;
    }
    if (!province) {
      toast.error("الرجاء اختيار المحافظة");
      return false;
    }
    if (!city.trim()) {
      toast.error("الرجاء إدخال المدينة");
      return false;
    }
    if (!address.trim()) {
      toast.error("الرجاء إدخال العنوان بالتفصيل");
      return false;
    }
    return true;
  };

  const handleContinue = () => {
    if (!validateForm()) return;

    // Save shipping info to localStorage
    const shippingInfo = {
      fullName,
      phone,
      province,
      city,
      address,
      postalCode,
      notes
    };
    localStorage.setItem('shippingInfo', JSON.stringify(shippingInfo));
    
    toast.success("تم حفظ معلومات الشحن");
    navigate('/checkout/payment');
  };

  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent" style={{fontFamily: 'Playfair Display, serif'}} data-testid="logo-link">
              FEMME LUXE
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-gray-700 hover:text-pink-500 transition-colors">المنتجات</Link>
              {user ? (
                <>
                  <Link to="/wishlist" className="text-gray-700 hover:text-pink-500 transition-colors">
                    <Heart size={22} />
                  </Link>
                  <Link to="/cart" className="text-gray-700 hover:text-pink-500 transition-colors">
                    <ShoppingCart size={22} />
                  </Link>
                  <Link to="/profile" className="text-gray-700 hover:text-pink-500 transition-colors">
                    <User size={22} />
                  </Link>
                </>
              ) : (
                <Button onClick={handleLogin} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full px-6">
                  تسجيل الدخول
                </Button>
              )}
            </nav>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-700">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Bar */}
        <CheckoutProgress currentStep={2} />

        {/* Trust Badges */}
        <TrustBadges />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8" data-testid="shipping-form">
              <h2 className="text-2xl font-bold mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
                معلومات الشحن
              </h2>

              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block font-semibold mb-2">الاسم الكامل *</label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="أدخل اسمك الكامل"
                      className="pr-10 py-6"
                      required
                      data-testid="fullname-input"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block font-semibold mb-2">رقم الهاتف *</label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05xxxxxxxx"
                      className="pr-10 py-6"
                      required
                      data-testid="phone-input"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">سنستخدم هذا الرقم للتواصل معك بخصوص الطلب</p>
                </div>

                {/* Province & City */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold mb-2">المحافظة / المنطقة *</label>
                    <Select value={province} onValueChange={setProvince}>
                      <SelectTrigger className="py-6" data-testid="province-select">
                        <SelectValue placeholder="اختر المحافظة" />
                      </SelectTrigger>
                      <SelectContent>
                        {provinces.map((prov) => (
                          <SelectItem key={prov} value={prov} data-testid={`province-${prov}`}>
                            {prov}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">المدينة *</label>
                    <Input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="أدخل المدينة"
                      className="py-6"
                      required
                      data-testid="city-input"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block font-semibold mb-2">العنوان بالتفصيل *</label>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-3 text-gray-400" size={20} />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="رقم المبنى، اسم الشارع، الحي..."
                      className="w-full pr-10 p-3 border rounded-lg min-h-[100px] focus:outline-none focus:ring-2 focus:ring-pink-500"
                      required
                      data-testid="address-input"
                    />
                  </div>
                </div>

                {/* Postal Code */}
                <div>
                  <label className="block font-semibold mb-2">الرمز البريدي (اختياري)</label>
                  <Input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="12345"
                    className="py-6"
                    data-testid="postal-code-input"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block font-semibold mb-2">ملاحظات إضافية (اختياري)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="أي ملاحظات خاصة بالتوصيل..."
                    className="w-full p-3 border rounded-lg min-h-[80px] focus:outline-none focus:ring-2 focus:ring-pink-500"
                    data-testid="notes-input"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24" data-testid="order-summary">
              <h3 className="font-bold text-xl mb-4">ملخص الطلب</h3>
              
              <div className="space-y-3 mb-6 pb-6 border-b">
                {cart.items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.product.name}</p>
                      <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الجزئي</span>
                  <span className="font-semibold">${cart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>
              </div>

              <Button
                onClick={handleContinue}
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-full mb-4"
                data-testid="continue-button"
              >
                متابعة إلى الدفع
              </Button>

              <Link to="/cart">
                <Button variant="outline" className="w-full rounded-full">
                  العودة إلى السلة
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutShipping;