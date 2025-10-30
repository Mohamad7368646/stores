import { useEffect, useState, useContext } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, Search, User, Menu, X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { AuthContext } from "@/App";
import ProductCard from "@/components/ProductCard";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Products = () => {
  const { user } = useContext(AuthContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || "");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, priceRange, sortBy, searchParams]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const searchTerm = searchParams.get('search');
      let url = `${API}/products?sort=${sortBy}`;
      
      if (searchTerm) {
        const response = await axios.get(`${API}/search?q=${encodeURIComponent(searchTerm)}`);
        setProducts(response.data);
      } else {
        if (selectedCategory) {
          url += `&category=${selectedCategory}`;
        }
        if (priceRange[0] > 0) {
          url += `&min_price=${priceRange[0]}`;
        }
        if (priceRange[1] < 1000) {
          url += `&max_price=${priceRange[1]}`;
        }
        
        const response = await axios.get(url);
        setProducts(response.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery });
    } else {
      setSearchParams({});
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchParams({});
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

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Input
                  type="text"
                  placeholder="ابحثي عن المنتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-full border-gray-300"
                  data-testid="search-input"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </form>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/products" className="text-pink-500 font-semibold" data-testid="nav-products">المنتجات</Link>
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
              <form onSubmit={handleSearch} className="mb-4">
                <Input
                  type="text"
                  placeholder="ابحثي عن المنتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full"
                  data-testid="mobile-search-input"
                />
              </form>
              <nav className="flex flex-col gap-3">
                <Link to="/products" className="text-pink-500 font-semibold" data-testid="mobile-nav-products">المنتجات</Link>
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

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-4" data-testid="filters-title">الفلاتر</h3>
              
              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">الفئة</h4>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleCategoryChange("")}
                    className={`text-right px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === "" ? "bg-pink-100 text-pink-600" : "hover:bg-gray-100"
                    }`}
                    data-testid="filter-all-categories"
                  >
                    الكل
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.slug)}
                      className={`text-right px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.slug ? "bg-pink-100 text-pink-600" : "hover:bg-gray-100"
                      }`}
                      data-testid={`filter-category-${category.slug}`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">السعر</h4>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={1000}
                  step={10}
                  className="mb-2"
                  data-testid="price-slider"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span data-testid="price-min">${priceRange[0]}</span>
                  <span data-testid="price-max">${priceRange[1]}</span>
                </div>
              </div>

              {/* Sort */}
              <div>
                <h4 className="font-semibold mb-3">الترتيب</h4>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger data-testid="sort-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest" data-testid="sort-newest">الأحدث</SelectItem>
                    <SelectItem value="price_low" data-testid="sort-price-low">السعر: من الأقل للأعلى</SelectItem>
                    <SelectItem value="price_high" data-testid="sort-price-high">السعر: من الأعلى للأقل</SelectItem>
                    <SelectItem value="popular" data-testid="sort-popular">الأكثر مبيعاً</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </aside>

          {/* Mobile Filters Button */}
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden fixed bottom-6 right-6 z-40 bg-pink-500 hover:bg-pink-600 text-white rounded-full w-14 h-14 shadow-lg"
            data-testid="mobile-filters-button"
          >
            <SlidersHorizontal size={24} />
          </Button>

          {/* Mobile Filters Overlay */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 bg-black/50 z-50" onClick={() => setShowFilters(false)} data-testid="filters-overlay">
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">الفلاتر</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X size={24} />
                  </button>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">الفئة</h4>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleCategoryChange("")}
                      className={`text-right px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === "" ? "bg-pink-100 text-pink-600" : "hover:bg-gray-100"
                      }`}
                    >
                      الكل
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.slug)}
                        className={`text-right px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.slug ? "bg-pink-100 text-pink-600" : "hover:bg-gray-100"
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">السعر</h4>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000}
                    step={10}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">الترتيب</h4>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">الأحدث</SelectItem>
                      <SelectItem value="price_low">السعر: من الأقل للأعلى</SelectItem>
                      <SelectItem value="price_high">السعر: من الأعلى للأقل</SelectItem>
                      <SelectItem value="popular">الأكثر مبيعاً</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-bold" style={{fontFamily: 'Playfair Display, serif'}} data-testid="products-page-title">
                {searchParams.get('search') ? `نتائج البحث عن "${searchParams.get('search')}"` : 'جميع المنتجات'}
              </h1>
              <p className="text-gray-600 mt-2" data-testid="products-count">{products.length} منتج</p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16" data-testid="no-products-message">
                <p className="text-gray-500 text-lg">لا توجد منتجات</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="products-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;