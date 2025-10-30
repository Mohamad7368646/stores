import { useEffect, useState } from "react";
import axios from "axios";
import { TrendingUp } from "lucide-react";
import ProductCard from "@/components/ProductCard";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BestSellers = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBestSellers();
  }, []);

  const fetchBestSellers = async () => {
    try {
      const response = await axios.get(`${API}/products?sort=popular&limit=4`);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching best sellers:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-gray-200 rounded-xl h-96"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-white" data-testid="best-sellers-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full mb-4">
            <TrendingUp size={20} />
            <span className="font-semibold">الأكثر مبيعاً</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold" style={{fontFamily: 'Playfair Display, serif'}} data-testid="bestsellers-title">
            المنتجات الأكثر طلباً
          </h2>
          <p className="text-gray-600 mt-4">القطع المفضلة لعميلاتنا</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="bestsellers-grid">
          {products.map((product, index) => (
            <div key={product.id} className="relative">
              <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                #{index + 1}
              </div>
              <ProductCard product={product} showBadge={true} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;