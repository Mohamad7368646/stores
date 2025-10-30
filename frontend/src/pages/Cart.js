import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Trash2, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchCart();
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API}/cart`, { withCredentials: true });
      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    try {
      await axios.put(`${API}/cart/${productId}?quantity=${newQuantity}`, {}, { withCredentials: true });
      fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast.error("فشل تحديث الكمية");
    }
  };

  const removeItem = async (productId) => {
    try {
      await axios.delete(`${API}/cart/${productId}`, { withCredentials: true });
      toast.success("تم حذف المنتج");
      fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
      toast.error("فشل حذف المنتج");
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete(`${API}/cart`, { withCredentials: true });
      toast.success("تم إفراغ السلة");
      fetchCart();
    } catch (error) {
      console.error("Error clearing cart:", error);
      toast.error("فشل إفراغ السلة");
    }
  };

  const proceedToCheckout = () => {
    toast.info("سيتم إضافة صفحة الدفع قريباً");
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
                  <Link to="/cart" className="text-pink-500" data-testid="nav-cart">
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
                <Link to="/cart" className="text-pink-500 font-semibold" data-testid="mobile-nav-cart">السلة</Link>
                <Link to="/profile" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-profile">حسابي</Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{fontFamily: 'Playfair Display, serif'}} data-testid="cart-title">
            سلة التسوق
          </h1>
          {cart.items.length > 0 && (
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-red-500 border-red-500 hover:bg-red-50 rounded-full"
              data-testid="clear-cart-button"
            >
              إفراغ السلة
            </Button>
          )}
        </div>

        {cart.items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm" data-testid="empty-cart-message">
            <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold mb-4">سلتك فارغة</h2>
            <p className="text-gray-600 mb-6">لم تقمي بإضافة أي منتجات بعد</p>
            <Link to="/products">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-8" data-testid="continue-shopping-button">
                تسوقي الآن
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2" data-testid="cart-items">
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <div key={item.product.id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4" data-testid={`cart-item-${item.product.id}`}>
                    <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded-lg"
                        data-testid="cart-item-image"
                      />
                    </Link>
                    
                    <div className="flex-1">
                      <Link to={`/products/${item.product.id}`}>
                        <h3 className="font-semibold text-lg mb-2 hover:text-pink-500" data-testid="cart-item-name">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-2xl font-bold text-pink-500 mb-3" data-testid="cart-item-price">
                        ${item.product.price}
                      </p>
                      
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          disabled={item.quantity <= 1}
                          className="rounded-full w-8 h-8"
                          data-testid="decrease-quantity"
                        >
                          <Minus size={14} />
                        </Button>
                        <span className="font-semibold w-8 text-center" data-testid="cart-item-quantity">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="rounded-full w-8 h-8"
                          data-testid="increase-quantity"
                        >
                          <Plus size={14} />
                        </Button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-red-500 hover:text-red-600"
                        data-testid="remove-item"
                      >
                        <Trash2 size={20} />
                      </button>
                      <p className="text-xl font-bold" data-testid="cart-item-total">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24" data-testid="order-summary">
                <h3 className="font-bold text-xl mb-6">ملخص الطلب</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">المجموع الجزئي</span>
                    <span className="font-semibold" data-testid="subtotal">${calculateTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">الشحن</span>
                    <span className="font-semibold text-green-600">مجاني</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-bold text-lg">الإجمالي</span>
                    <span className="font-bold text-2xl text-pink-500" data-testid="total">${calculateTotal()}</span>
                  </div>
                </div>

                <Button
                  onClick={proceedToCheckout}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-full shadow-lg"
                  data-testid="checkout-button"
                >
                  إتمام الطلب
                </Button>

                <Link to="/products" className="block mt-4">
                  <Button variant="outline" className="w-full rounded-full" data-testid="continue-shopping">
                    متابعة التسوق
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;