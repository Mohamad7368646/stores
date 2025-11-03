import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, CreditCard, Wallet, DollarSign, CheckCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import CheckoutProgress from "@/components/CheckoutProgress";
import TrustBadges from "@/components/TrustBadges";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutPayment = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState({ items: [] });
  const [shippingInfo, setShippingInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Payment method
  const [paymentMethod, setPaymentMethod] = useState("");
  
  // Card details (for Visa/Mastercard)
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    
    // Check if shipping info exists
    const savedShippingInfo = localStorage.getItem('shippingInfo');
    if (!savedShippingInfo) {
      toast.error("الرجاء إدخال معلومات الشحن أولاً");
      navigate('/checkout/shipping');
      return;
    }
    setShippingInfo(JSON.parse(savedShippingInfo));
    
    fetchCart();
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

  const validateCardForm = () => {
    if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
      toast.error("الرجاء إدخال رقم بطاقة صحيح (16 رقم)");
      return false;
    }
    if (!cardName.trim()) {
      toast.error("الرجاء إدخال اسم حامل البطاقة");
      return false;
    }
    if (!expiryDate || expiryDate.length !== 5) {
      toast.error("الرجاء إدخال تاريخ الانتهاء بصيغة MM/YY");
      return false;
    }
    if (!cvv || cvv.length !== 3) {
      toast.error("الرجاء إدخال رمز CVV (3 أرقام)");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!paymentMethod) {
      toast.error("الرجاء اختيار طريقة الدفع");
      return;
    }

    if (paymentMethod === "card" && !validateCardForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate payment processing for card/paypal
      if (paymentMethod === "card" || paymentMethod === "paypal") {
        // Simulate payment processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        toast.success("تمت عملية الدفع بنجاح");
      }

      // Prepare order data
      const orderData = {
        items: cart.items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        })),
        total: parseFloat(calculateTotal()),
        payment_method: paymentMethod,
        shipping_address: shippingInfo,
        status: paymentMethod === 'cod' ? 'pending' : 'paid'
      };

      // Create order
      const response = await axios.post(`${API}/orders`, orderData, { withCredentials: true });

      // Clear cart
      await axios.delete(`${API}/cart`, { withCredentials: true });
      
      // Clear shipping info from localStorage
      localStorage.removeItem('shippingInfo');
      localStorage.removeItem('paymentInfo');

      toast.success("تم إنشاء الطلب بنجاح!");
      
      // Navigate to order success page
      navigate(`/order-success/${response.data.id}`);

    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("حدث خطأ أثناء إنشاء الطلب");
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  const calculateTotal = () => {
    return cart.items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0).toFixed(2);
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
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent" style={{fontFamily: 'Playfair Display, serif'}}>
              FEMME LUXE
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-gray-700 hover:text-pink-500 transition-colors">المنتجات</Link>
              {user && (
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
        <CheckoutProgress currentStep={3} />

        {/* Trust Badges */}
        <TrustBadges />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8" data-testid="payment-form">
              <div className="flex items-center gap-2 mb-6">
                <Lock className="text-green-600" size={24} />
                <h2 className="text-2xl font-bold" style={{fontFamily: 'Playfair Display, serif'}}>
                  الدفع الآمن
                </h2>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4 mb-8">
                <h3 className="font-semibold text-lg mb-4">اختر طريقة الدفع</h3>
                
                {/* Card Payment */}
                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === "card"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-pink-200"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                  data-testid="payment-card"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "card" ? "border-pink-500 bg-pink-500" : "border-gray-300"
                    }`}>
                      {paymentMethod === "card" && <CheckCircle size={16} className="text-white" />}
                    </div>
                    <CreditCard className="text-pink-500" size={24} />
                    <div className="flex-1">
                      <p className="font-semibold">بطاقة ائتمان / Visa / Mastercard</p>
                      <p className="text-sm text-gray-500">دفع آمن ومشفر 100%</p>
                    </div>
                    <div className="flex gap-2">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6" />
                    </div>
                  </div>
                </div>

                {/* Cash on Delivery */}
                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === "cod"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-pink-200"
                  }`}
                  onClick={() => setPaymentMethod("cod")}
                  data-testid="payment-cod"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "cod" ? "border-pink-500 bg-pink-500" : "border-gray-300"
                    }`}>
                      {paymentMethod === "cod" && <CheckCircle size={16} className="text-white" />}
                    </div>
                    <Wallet className="text-green-500" size={24} />
                    <div className="flex-1">
                      <p className="font-semibold">الدفع عند الاستلام</p>
                      <p className="text-sm text-gray-500">ادفعي نقداً عند استلام الطلب</p>
                    </div>
                  </div>
                </div>

                {/* PayPal */}
                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    paymentMethod === "paypal"
                      ? "border-pink-500 bg-pink-50"
                      : "border-gray-200 hover:border-pink-200"
                  }`}
                  onClick={() => setPaymentMethod("paypal")}
                  data-testid="payment-paypal"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      paymentMethod === "paypal" ? "border-pink-500 bg-pink-500" : "border-gray-300"
                    }`}>
                      {paymentMethod === "paypal" && <CheckCircle size={16} className="text-white" />}
                    </div>
                    <DollarSign className="text-blue-500" size={24} />
                    <div className="flex-1">
                      <p className="font-semibold">PayPal</p>
                      <p className="text-sm text-gray-500">دفع سريع وآمن عبر PayPal</p>
                    </div>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/200px-PayPal.svg.png" alt="PayPal" className="h-6" />
                  </div>
                </div>
              </div>

              {/* Card Details Form (shown only if card selected) */}
              {paymentMethod === "card" && (
                <div className="space-y-6 animate-fadeIn" data-testid="card-details-form">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-6 rounded-xl text-white mb-6">
                    <p className="text-sm mb-4">معلومات البطاقة</p>
                    <div className="text-2xl font-mono tracking-wider mb-4">
                      {cardNumber || "•••• •••• •••• ••••"}
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs mb-1">اسم حامل البطاقة</p>
                        <p className="font-semibold">{cardName || "YOUR NAME"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs mb-1">تاريخ الانتهاء</p>
                        <p className="font-semibold">{expiryDate || "MM/YY"}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">رقم البطاقة *</label>
                    <Input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="py-6 font-mono"
                      data-testid="card-number-input"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">اسم حامل البطاقة *</label>
                    <Input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      placeholder="JOHN DOE"
                      className="py-6"
                      data-testid="card-name-input"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">تاريخ الانتهاء *</label>
                      <Input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="py-6 font-mono"
                        data-testid="expiry-date-input"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">CVV *</label>
                      <Input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="123"
                        maxLength={3}
                        className="py-6 font-mono"
                        data-testid="cvv-input"
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      🔒 جميع معلومات بطاقتك محمية ومشفرة بتقنية SSL. لن نقوم بحفظ معلومات بطاقتك الائتمانية.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === "cod" && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 animate-fadeIn">
                  <p className="text-sm text-green-800">
                    ✓ سيتم الدفع نقداً عند استلام الطلب. يرجى تجهيز المبلغ الكامل.
                  </p>
                </div>
              )}

              {paymentMethod === "paypal" && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 animate-fadeIn">
                  <p className="text-sm text-blue-800">
                    ℹ️ سيتم تحويلك إلى صفحة PayPal الآمنة لإتمام عملية الدفع.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-xl mb-4">ملخص الطلب</h3>
              
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الجزئي</span>
                  <span className="font-semibold">${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t">
                  <span className="font-bold text-lg">الإجمالي</span>
                  <span className="font-bold text-3xl text-pink-500">${calculateTotal()}</span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={loading || !paymentMethod}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-full mb-4"
                data-testid="place-order-button"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    جاري المعالجة...
                  </span>
                ) : (
                  'إتمام الطلب'
                )}
              </Button>

              <Link to="/checkout/shipping">
                <Button variant="outline" className="w-full rounded-full">
                  العودة إلى معلومات الشحن
                </Button>
              </Link>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <Lock size={14} />
                <span>معاملة آمنة ومشفرة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPayment;
