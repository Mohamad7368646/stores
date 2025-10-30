import { useEffect, useState, useContext } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Star, Minus, Plus, Truck, RotateCcw, Shield, Ruler, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import SizeGuideModal from "@/components/SizeGuideModal";
import ReviewsSection from "@/components/ReviewsSection";
import RelatedProducts from "@/components/RelatedProducts";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [expandedSection, setExpandedSection] = useState("features");
  const [imageZoom, setImageZoom] = useState(false);

  useEffect(() => {
    fetchProduct();
    if (user) {
      checkWishlist();
    }
  }, [id, user]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      const productData = response.data;
      setProduct(productData);
      
      // Set default selections
      if (productData.sizes && productData.sizes.length > 0) {
        setSelectedSize(productData.sizes[0]);
      }
      if (productData.colors && productData.colors.length > 0) {
        setSelectedColor(productData.colors[0]);
      }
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

    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast.error("الرجاء اختيار المقاس");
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

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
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

  const getProductCategory = () => {
    if (product.category === 'shoes') return 'shoes';
    return 'fashion';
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

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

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
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600" data-testid="breadcrumb">
          <Link to="/" className="hover:text-pink-500">الرئيسية</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-pink-500">المنتجات</Link>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-12">
            {/* Images */}
            <div>
              <div 
                className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100 relative group cursor-zoom-in"
                onMouseEnter={() => setImageZoom(true)}
                onMouseLeave={() => setImageZoom(false)}
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className={`w-full h-full object-cover transition-transform duration-300 ${imageZoom ? 'scale-150' : 'scale-100'}`}
                  data-testid="product-main-image"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? "border-pink-500 ring-2 ring-pink-200" : "border-transparent hover:border-gray-300"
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
              <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}} data-testid="product-name">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                    />
                  ))}\n                </div>
                <span className="text-gray-600" data-testid="product-rating">{product.rating} ({product.reviews_count} تقييم)</span>
              </div>

              <div className="text-4xl font-bold text-pink-500 mb-6" data-testid="product-price">
                ${product.price}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed" data-testid="product-description">
                {product.description}
              </p>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block font-semibold">المقاس</label>
                    <button
                      onClick={() => setShowSizeGuide(true)}
                      className="flex items-center gap-1 text-sm text-pink-500 hover:text-pink-600"
                      data-testid="size-guide-button"
                    >
                      <Ruler size={16} />
                      دليل المقاسات
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          selectedSize === size
                            ? "border-pink-500 bg-pink-50 text-pink-600"
                            : "border-gray-300 hover:border-pink-300"
                        }`}
                        data-testid={`size-${size}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <label className="block font-semibold mb-3">اللون</label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          selectedColor === color
                            ? "border-pink-500 bg-pink-50 text-pink-600"
                            : "border-gray-300 hover:border-pink-300"
                        }`}
                        data-testid={`color-${color}`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <label className="block font-semibold mb-3">الكمية</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="rounded-full w-12 h-12"
                    data-testid="decrease-quantity"
                  >
                    <Minus size={18} />
                  </Button>
                  <span className="text-2xl font-semibold w-16 text-center" data-testid="quantity-value">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-full w-12 h-12"
                    data-testid="increase-quantity"
                  >
                    <Plus size={18} />
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <Button
                  onClick={addToCart}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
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

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <Truck className="mx-auto mb-2 text-pink-500" size={24} />
                  <p className="text-xs text-gray-600">شحن مجاني</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="mx-auto mb-2 text-pink-500" size={24} />
                  <p className="text-xs text-gray-600">إرجاع سهل</p>
                </div>
                <div className="text-center">
                  <Shield className="mx-auto mb-2 text-pink-500" size={24} />
                  <p className="text-xs text-gray-600">دفع آمن</p>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion Sections */}
          <div className="px-6 md:px-12 pb-12">
            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="border-t py-6">
                <button
                  onClick={() => toggleSection('features')}
                  className="flex items-center justify-between w-full text-right"
                  data-testid="features-toggle"
                >
                  <h3 className="text-xl font-bold">المميزات</h3>
                  {expandedSection === 'features' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'features' && (
                  <ul className="mt-4 space-y-2" data-testid="features-list">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-pink-500">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Material & Care */}
            {product.material && (
              <div className="border-t py-6">
                <button
                  onClick={() => toggleSection('care')}
                  className="flex items-center justify-between w-full text-right"
                  data-testid="care-toggle"
                >
                  <h3 className="text-xl font-bold">المادة والعناية</h3>
                  {expandedSection === 'care' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'care' && (
                  <div className="mt-4 space-y-3" data-testid="care-info">
                    <div>
                      <span className="font-semibold">المادة: </span>
                      <span className="text-gray-600">{product.material}</span>
                    </div>
                    {product.care_instructions && (
                      <div>
                        <span className="font-semibold">تعليمات العناية: </span>
                        <span className="text-gray-600">{product.care_instructions}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Shipping */}
            {product.shipping_info && (
              <div className="border-t py-6">
                <button
                  onClick={() => toggleSection('shipping')}
                  className="flex items-center justify-between w-full text-right"
                  data-testid="shipping-toggle"
                >
                  <h3 className="text-xl font-bold">الشحن والإرجاع</h3>
                  {expandedSection === 'shipping' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {expandedSection === 'shipping' && (
                  <div className="mt-4 space-y-3" data-testid="shipping-info">
                    <p className="text-gray-600">{product.shipping_info}</p>
                    {product.return_policy && (
                      <p className="text-gray-600">{product.return_policy}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-8">
          <ReviewsSection reviews={product.reviews || []} productId={product.id} />
        </div>

        {/* Related Products */}
        <RelatedProducts category={product.category} currentProductId={product.id} />
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={showSizeGuide}
        onClose={() => setShowSizeGuide(false)}
        category={getProductCategory()}
      />
    </div>
  );
};

export default ProductDetail;