import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Search, Percent, Clock, TrendingDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import ProductCard from "@/components/ProductCard";
import SEO from "@/components/SEO";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Sales = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDiscount, setSelectedDiscount] = useState("all");

  useEffect(() => {
    fetchSaleProducts();
  }, []);

  const fetchSaleProducts = async () => {
    try {
      const response = await axios.get(`${API}/products?limit=100`);
      // فلترة المنتجات التي عليها خصم
      const saleProducts = response.data.filter(product => product.discount && product.discount > 0);
      setProducts(saleProducts);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const filterByDiscount = (discount) => {
    setSelectedDiscount(discount);
  };

  const getFilteredProducts = () => {
    if (selectedDiscount === "all") return products;
    
    if (selectedDiscount === "50+") {
      return products.filter(p => p.discount >= 50);
    } else if (selectedDiscount === "30-50") {
      return products.filter(p => p.discount >= 30 && p.discount < 50);
    } else if (selectedDiscount === "10-30") {
      return products.filter(p => p.discount >= 10 && p.discount < 30);
    }
    return products;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="التخفيضات الكبرى - خصومات تصل إلى 70% | FEMME LUXE"
        description="تسوقي من مجموعة التخفيضات المميزة! خصومات هائلة تصل إلى 70% على منتجات نسائية فاخرة. عروض لفترة محدودة!"
        keywords="تخفيضات, خصومات, عروض نسائية, تنزيلات, أسعار مخفضة, تخفيضات نهاية الموسم, عروض خاصة"
      />
      
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent" style={{fontFamily: 'Playfair Display, serif'}}>
              FEMME LUXE
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-pink-500 transition-colors">الرئيسية</Link>
              <Link to="/products" className="text-gray-700 hover:text-pink-500 transition-colors">المنتجات</Link>
              <Link to="/sales" className="text-pink-500 font-semibold flex items-center gap-1">
                <Percent size={18} />
                التخفيضات
              </Link>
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <Link to="/" className="block text-gray-700 hover:text-pink-500">الرئيسية</Link>
              <Link to="/products" className="block text-gray-700 hover:text-pink-500">المنتجات</Link>
              <Link to="/sales" className="block text-pink-500 font-semibold flex items-center gap-1">
                <Percent size={18} />
                التخفيضات
              </Link>
              {user ? (
                <>
                  <Link to="/wishlist" className="block text-gray-700 hover:text-pink-500">المفضلة</Link>
                  <Link to="/cart" className="block text-gray-700 hover:text-pink-500">السلة</Link>
                  <Link to="/profile" className="block text-gray-700 hover:text-pink-500">الملف الشخصي</Link>
                </>
              ) : (
                <Button onClick={handleLogin} className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full">
                  تسجيل الدخول
                </Button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="animate-pulse" size={40} />
              <h1 className="text-5xl md:text-6xl font-bold" style={{fontFamily: 'Playfair Display, serif'}}>
                التخفيضات الكبرى
              </h1>
              <Zap className="animate-pulse" size={40} />
            </div>
            <p className="text-xl md:text-2xl mb-6 font-light">
              وفري حتى 70% على مجموعة مختارة من المنتجات
            </p>
            <div className="flex items-center justify-center gap-4 text-lg">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock size={20} />
                <span>عروض لفترة محدودة</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <TrendingDown size={20} />
                <span>خصومات تصل إلى 70%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Percent className="text-pink-500" size={22} />
              فلترة حسب نسبة الخصم
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => filterByDiscount("all")}
                className={`rounded-full ${selectedDiscount === "all" ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                الكل ({products.length})
              </Button>
              <Button
                onClick={() => filterByDiscount("50+")}
                className={`rounded-full ${selectedDiscount === "50+" ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                50% فأكثر ({products.filter(p => p.discount >= 50).length})
              </Button>
              <Button
                onClick={() => filterByDiscount("30-50")}
                className={`rounded-full ${selectedDiscount === "30-50" ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                30% - 50% ({products.filter(p => p.discount >= 30 && p.discount < 50).length})
              </Button>
              <Button
                onClick={() => filterByDiscount("10-30")}
                className={`rounded-full ${selectedDiscount === "10-30" ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                10% - 30% ({products.filter(p => p.discount >= 10 && p.discount < 30).length})
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                {selectedDiscount === "all" ? "جميع المنتجات المخفضة" : `منتجات بخصم ${selectedDiscount}`}
              </h2>
              <p className="text-gray-600">{filteredProducts.length} منتج</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Percent size={48} className="text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2">لا توجد منتجات مخفضة حالياً</h3>
            <p className="text-gray-600 mb-6">تابعنا للحصول على آخر العروض والتخفيضات</p>
            <Link to="/products">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full px-8">
                تصفح جميع المنتجات
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sales;
