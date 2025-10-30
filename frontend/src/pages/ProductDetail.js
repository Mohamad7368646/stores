import { useEffect, useState, useContext } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Star, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchProduct();
    if (user) {
      checkWishlist();
    }
  }, [id, user]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.error("فشل تحميل المنتج");
    } finally {
      setLoading(false);
    }
  };

  const checkWishlist = async () => {
    try {
      const response = await axios.get(`${API}/wishlist`, { withCredentials: true });
      const wishlistIds = response.data.products.map(p => p.id);
      setInWishlist(wishlistIds.includes(id));
    } catch (error) {
      console.error("Error checking wishlist:", error);
    }
  };

  const addToCart = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      await axios.post(`${API}/cart`, {
        product_id: id,
        quantity: quantity
      }, { withCredentials: true });
      toast.success("تمت إضافة المنتج إلى السلة!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("فشل إضافة المنتج إلى السلة");
    }
  };

  const toggleWishlist = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      if (inWishlist) {
        await axios.delete(`${API}/wishlist/${id}`, { withCredentials: true });
        setInWishlist(false);
        toast.success("تمت إزالة المنتج من المفضلة");
      } else {
        await axios.post(`${API}/wishlist/${id}`, {}, { withCredentials: true });
        setInWishlist(true);
        toast.success("تمت إضافة المنتج إلى المفضلة!");
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error);
      toast.error("حدث خطأ");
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

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">المنتج غير موجود</h2>
          <Button onClick={() => navigate('/products')}>العودة للمنتجات</Button>
        </div>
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
                {user ? (
                  <>
                    <Link to="/wishlist" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-wishlist">المفضلة</Link>
                    <Link to="/cart" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-cart">السلة</Link>
                    <Link to="/profile" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-profile">حسابي</Link>
                  </>
                ) : (
                  <Button onClick={handleLogin} className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full" data-testid="mobile-login-button">
                    تسجيل الدخول
                  </Button>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-12">
            {/* Images */}
            <div>
              <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="product-main-image"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? "border-pink-500" : "border-transparent"
                    }`}
                    data-testid={`product-thumbnail-${index}`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="text-3xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="product-name">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-gray-600" data-testid="product-rating">{product.rating} ({product.reviews_count} تقييم)</span>
              </div>

              <div className="text-4xl font-bold text-pink-500 mb-6" data-testid="product-price">
                ${product.price}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed" data-testid="product-description">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block font-semibold mb-2">الكمية</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="rounded-full"
                    data-testid="decrease-quantity"
                  >
                    <Minus size={18} />
                  </Button>
                  <span className="text-xl font-semibold w-12 text-center" data-testid="quantity-value">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-full"
                    data-testid="increase-quantity"
                  >
                    <Plus size={18} />
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-6">
                <Button
                  onClick={addToCart}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-full"
                  data-testid="add-to-cart-button"
                >
                  <ShoppingCart className="ml-2" size={20} />
                  إضافة إلى السلة
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleWishlist}
                  className={`rounded-full w-14 h-14 ${
                    inWishlist ? "bg-pink-100 text-pink-500 border-pink-500" : ""
                  }`}
                  data-testid="toggle-wishlist-button"
                >
                  <Heart size={24} className={inWishlist ? "fill-current" : ""} />
                </Button>
              </div>

              {/* Stock */}
              <div className="text-sm text-gray-600" data-testid="product-stock">
                {product.stock > 0 ? (
                  <span className="text-green-600">متوفر في المخزون ({product.stock} قطعة)</span>
                ) : (
                  <span className="text-red-600">غير متوفر</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;