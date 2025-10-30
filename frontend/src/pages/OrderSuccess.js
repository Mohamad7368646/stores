import { useContext, useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, CheckCircle, Package, MapPin, CreditCard, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const OrderSuccess = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    if (orderId) {
      fetchOrder();
    }
  }, [user, orderId]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders`, { withCredentials: true });
      const foundOrder = response.data.find(o => o.id === orderId);
      if (foundOrder) {
        setOrder(foundOrder);
      }
    } catch (error) {
      console.error("Error fetching order:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const getPaymentMethodName = (method) => {
    const methods = {
      'card': 'بطاقة ائتمان',
      'cod': 'الدفع عند الاستلام',
      'paypal': 'PayPal',
      'visa': 'فيزا',
      'mastercard': 'ماستركارد'
    };
    return methods[method] || method;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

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

      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* Success Message */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent" style={{fontFamily: 'Playfair Display, serif'}}>
              تم إتمام طلبك بنجاح!
            </h1>
            
            <p className="text-gray-600 text-lg mb-6">
              شكراً لتسوقك معنا. تم استلام طلبك وسيتم معالجته قريباً.
            </p>

            {order && (
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">رقم الطلب</p>
                <p className="text-2xl font-bold text-pink-600" data-testid="order-id">#{order.id}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/orders">
                <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-8 py-6">
                  عرض طلباتي
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="outline" className="rounded-full px-8 py-6">
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </div>

          {/* Order Details */}
          {order && (
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6" style={{fontFamily: 'Playfair Display, serif'}}>
                تفاصيل الطلب
              </h2>

              {/* Order Items */}
              <div className="mb-6 pb-6 border-b">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Package size={20} />
                  المنتجات
                </h3>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Package className="text-gray-400" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">المنتج #{item.product_id}</p>
                        <p className="text-sm text-gray-600">الكمية: {item.quantity}</p>
                        <p className="text-sm text-gray-600">السعر: ${item.price}</p>
                      </div>
                      <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              {order.shipping_address && (
                <div className="mb-6 pb-6 border-b">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <MapPin size={20} />
                    عنوان الشحن
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700">
                    <p className="font-semibold mb-1">{order.shipping_address.fullName}</p>
                    <p>{order.shipping_address.phone}</p>
                    <p>{order.shipping_address.address}</p>
                    <p>{order.shipping_address.city}, {order.shipping_address.province}</p>
                    {order.shipping_address.postalCode && (
                      <p>الرمز البريدي: {order.shipping_address.postalCode}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Payment Method */}
              <div className="mb-6 pb-6 border-b">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <CreditCard size={20} />
                  طريقة الدفع
                </h3>
                <p className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700">
                  {getPaymentMethodName(order.payment_method)}
                </p>
              </div>

              {/* Order Total */}
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-600">المجموع الجزئي</span>
                  <span className="font-semibold">${order.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-600">الشحن</span>
                  <span className="font-semibold text-green-600">مجاني</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-pink-200">
                  <span className="text-xl font-bold">الإجمالي</span>
                  <span className="text-2xl font-bold text-pink-600">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Additional Info */}
          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-semibold mb-3">ماذا بعد؟</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span>سيتم تأكيد طلبك خلال 24 ساعة</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span>سيتم شحن طلبك خلال 2-3 أيام عمل</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span>يمكنك تتبع حالة طلبك من صفحة "طلباتي"</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <span>سنرسل لك تحديثات عبر البريد الإلكتروني والرسائل النصية</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
