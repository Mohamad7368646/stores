import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Orders = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/orders`, { withCredentials: true });
      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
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

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-gray-700 hover:text-pink-500 transition-colors" data-testid="nav-products">المنتجات</Link>
              {user ? (
                <>
                  <Link to="/wishlist" className="text-gray-700 hover:text-pink-500 transition-colors" data-testid="nav-wishlist">
                    <Heart size={22} />
                  </Link>
                  <Link to="/cart" className="text-gray-700 hover:text-pink-500 transition-colors" data-testid="nav-cart">
                    <ShoppingCart size={22} />
                  </Link>
                  <Link to="/profile" className="text-gray-700 hover:text-pink-500 transition-colors" data-testid="nav-profile">
                    <User size={22} />
                  </Link>
                </>
              ) : (
                <Button onClick={handleLogin} className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-6" data-testid="login-button">
                  تسجيل الدخول
                </Button>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
              <nav className="flex flex-col gap-3">
                <Link to="/products" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-products">المنتجات</Link>
                <Link to="/wishlist" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-wishlist">المفضلة</Link>
                <Link to="/cart" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-cart">السلة</Link>
                <Link to="/profile" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-profile">حسابي</Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8" style={{fontFamily: 'Playfair Display, serif'}} data-testid="orders-title">
          طلباتي
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm" data-testid="no-orders-message">
            <Package size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold mb-4">لا توجد طلبات</h2>
            <p className="text-gray-600 mb-6">لم تقمي بأي طلبات بعد</p>
            <Link to="/products">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-8" data-testid="start-shopping-button">
                ابدأي التسوق
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4" data-testid="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-xl shadow-sm p-6" data-testid={`order-${order.id}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-semibold text-lg" data-testid="order-id">طلب #{order.id.substring(0, 8)}</p>
                    <p className="text-sm text-gray-600" data-testid="order-date">{new Date(order.created_at).toLocaleDateString('ar')}</p>
                  </div>
                  <span className="px-4 py-2 rounded-full text-sm bg-yellow-100 text-yellow-800" data-testid="order-status">
                    {order.status === 'pending' ? 'قيد المعالجة' : order.status}
                  </span>
                </div>
                
                <div className="space-y-3 mb-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4" data-testid={`order-item-${index}`}>
                      <img src={item.product_image} alt={item.product_name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className="font-medium" data-testid="order-item-name">{item.product_name}</p>
                        <p className="text-sm text-gray-600" data-testid="order-item-quantity">الكمية: {item.quantity}</p>
                      </div>
                      <p className="font-semibold" data-testid="order-item-price">${item.price}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="font-semibold text-lg">الإجمالي</span>
                  <span className="font-bold text-2xl text-pink-500" data-testid="order-total">${order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;