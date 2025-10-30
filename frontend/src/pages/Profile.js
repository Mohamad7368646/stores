import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Package, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AuthContext } from "@/App";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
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

  const handleLogout = async () => {
    await logout();
    navigate('/');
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
                  <Link to="/profile" className="text-pink-500" data-testid="nav-profile">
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
                <Link to="/profile" className="text-pink-500 font-semibold" data-testid="mobile-nav-profile">حسابي</Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <div className="flex items-center gap-6">
              {user?.picture ? (
                <img src={user.picture} alt={user.name} className="w-20 h-20 rounded-full" data-testid="user-avatar" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold" data-testid="user-avatar-fallback">
                  {user?.name?.charAt(0)}
                </div>
              )}
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1" data-testid="user-name">{user?.name}</h1>
                <p className="text-gray-600" data-testid="user-email">{user?.email}</p>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="rounded-full border-red-500 text-red-500 hover:bg-red-50"
                data-testid="logout-button"
              >
                <LogOut size={18} className="ml-2" />
                تسجيل الخروج
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="orders" className="bg-white rounded-2xl shadow-sm p-8" data-testid="profile-tabs">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="orders" data-testid="orders-tab">طلباتي</TabsTrigger>
              <TabsTrigger value="info" data-testid="info-tab">معلوماتي</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" data-testid="orders-content">
              <h2 className="text-xl font-bold mb-6">طلباتي</h2>
              {orders.length === 0 ? (
                <div className="text-center py-16" data-testid="no-orders-message">
                  <Package size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">لم تقمي بأي طلبات بعد</p>
                </div>
              ) : (
                <div className="space-y-4" data-testid="orders-list">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-xl p-4" data-testid={`order-${order.id}`}>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-semibold" data-testid="order-id">طلب #{order.id.substring(0, 8)}</p>
                          <p className="text-sm text-gray-600" data-testid="order-date">{new Date(order.created_at).toLocaleDateString('ar')}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800" data-testid="order-status">
                          {order.status === 'pending' ? 'قيد المعالجة' : order.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex items-center gap-3" data-testid={`order-item-${index}`}>
                            <img src={item.product_image} alt={item.product_name} className="w-12 h-12 object-cover rounded" />
                            <div className="flex-1">
                              <p className="font-medium text-sm" data-testid="order-item-name">{item.product_name}</p>
                              <p className="text-xs text-gray-600" data-testid="order-item-quantity">الكمية: {item.quantity}</p>
                            </div>
                            <p className="font-semibold" data-testid="order-item-price">${item.price}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="border-t pt-3 flex justify-between">
                        <span className="font-semibold">الإجمالي</span>
                        <span className="font-bold text-pink-500" data-testid="order-total">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="info" data-testid="info-content">
              <h2 className="text-xl font-bold mb-6">معلومات الحساب</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600">الاسم</label>
                  <p className="font-semibold" data-testid="info-name">{user?.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">البريد الإلكتروني</label>
                  <p className="font-semibold" data-testid="info-email">{user?.email}</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;