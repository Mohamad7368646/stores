import { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, User, Menu, X, Percent } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import ProductCard from "@/components/ProductCard";
import HeroCarousel from "@/components/HeroCarousel";
import SpecialOffers from "@/components/SpecialOffers";
import BestSellers from "@/components/BestSellers";
import Testimonials from "@/components/Testimonials";
import InstagramFeed from "@/components/InstagramFeed";
import Newsletter from "@/components/Newsletter";
import WhyChooseUs from "@/components/WhyChooseUs";
import SearchBar from "@/components/SearchBar";
import SEO from "@/components/SEO";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const { user } = useContext(AuthContext);
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchFeaturedProducts();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API}/products?limit=8`);
      setFeaturedProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FEMME LUXE",
    "url": "https://shopchic-1.preview.emergentagent.com",
    "logo": "https://shopchic-1.preview.emergentagent.com/logo.png",
    "description": "متجر المنتجات النسائية الفاخرة",
    "sameAs": [
      "https://facebook.com/femmeluxe",
      "https://instagram.com/femmeluxe",
      "https://twitter.com/femmeluxe"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="FEMME LUXE - متجر المنتجات النسائية الفاخرة | أزياء وإكسسوارات نسائية"
        description="اكتشفي أحدث صيحات الموضة النسائية في FEMME LUXE. منتجات فاخرة، خصومات حصرية، شحن مجاني، ودفع آمن. تسوقي الآن!"
        keywords="متجر نسائي, أزياء نسائية, ملابس نسائية فاخرة, إكسسوارات نسائية, مجوهرات, مكياج, تخفيضات, شحن مجاني, دفع آمن"
        structuredData={organizationSchema}
      />
      
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent" style={{fontFamily: 'Playfair Display, serif'}} data-testid="logo-link">
              FEMME LUXE
            </Link>

            {/* Desktop Search */}
            <SearchBar className="hidden md:block flex-1 max-w-md mx-8" />

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-gray-700 hover:text-pink-500 transition-colors" data-testid="nav-products">المنتجات</Link>
              <Link to="/sales" className="text-pink-500 hover:text-pink-600 font-semibold transition-colors flex items-center gap-1" data-testid="nav-sales">
                <Percent size={18} />
                التخفيضات
              </Link>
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
              <div className="mb-4">
                <SearchBar />
              </div>
              <nav className="flex flex-col gap-3">
                <Link to="/products" className="text-gray-700 hover:text-pink-500" data-testid="mobile-nav-products">المنتجات</Link>
                <Link to="/sales" className="text-pink-500 hover:text-pink-600 font-semibold flex items-center gap-1" data-testid="mobile-nav-sales">
                  <Percent size={18} />
                  التخفيضات
                </Link>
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

      {/* Main Content */}
      <main>
        {/* Hero Carousel */}
        <HeroCarousel />

        {/* Special Offers */}
        <SpecialOffers />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Categories */}
        <section className="py-16 bg-white" aria-label="تصنيفات المنتجات">
          <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{fontFamily: 'Playfair Display, serif'}} data-testid="categories-title">
            تسوقي حسب الفئة
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl aspect-square shadow-md hover:shadow-xl transition-all"
                data-testid={`category-${category.slug}`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                  <h3 className="text-white text-xl font-semibold">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <BestSellers />

      {/* Featured Products */}
      <section className="py-16 bg-gray-50" aria-label="المنتجات المميزة">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12" style={{fontFamily: 'Playfair Display, serif'}} data-testid="featured-products-title">
            المنتجات المميزة
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline" className="border-pink-500 text-pink-500 hover:bg-pink-50 rounded-full px-8 py-6 text-lg" data-testid="view-all-products-button" aria-label="عرض جميع المنتجات">
                عرض جميع المنتجات
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* Newsletter */}
      <Newsletter />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12" role="contentinfo">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{fontFamily: 'Playfair Display, serif'}}>FEMME LUXE</h3>
              <p className="text-gray-400">متجرك المفضل لأحدث صيحات الموضة</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">روابط سريعة</h4>
              <div className="flex flex-col gap-2">
                <Link to="/products" className="text-gray-400 hover:text-white transition-colors">المنتجات</Link>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">من نحن</Link>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">اتصل بنا</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">تابعينا</h4>
              <p className="text-gray-400">ابقي على اطلاع بأحدث العروض والمنتجات</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 FEMME LUXE. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;