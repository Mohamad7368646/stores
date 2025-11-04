import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import LazyImage from "@/components/LazyImage";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductCard = ({ product, showBadge = false, onQuickView }) => {
  const { user } = useContext(AuthContext);
  const [isHovered, setIsHovered] = useState(false);

  const addToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      await axios.post(`${API}/cart`, {
        product_id: product.id,
        quantity: 1
      }, { withCredentials: true });
      toast.success("تمت إضافة المنتج إلى السلة!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("فشل إضافة المنتج إلى السلة");
    }
  };

  const addToWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      await axios.post(`${API}/wishlist/${product.id}`, {}, { withCredentials: true });
      toast.success("تمت إضافة المنتج إلى المفضلة!");
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      toast.error("فشل إضافة المنتج إلى المفضلة");
    }
  };

  return (
    <article
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`product-card-${product.id}`}
      itemScope
      itemType="https://schema.org/Product"
    >
      <Link to={`/products/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <LazyImage
            src={product.images[0]}
            alt={`${product.name} - صورة المنتج`}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            itemProp="image"
          />
          
          {/* Badges */}
          {showBadge && product.rating >= 4.8 && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg" aria-label="الأكثر مبيعاً">
              الأكثر مبيعاً
            </span>
          )}
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg" aria-label={`خصم ${product.discount}%`}>
              -{product.discount}%
            </span>
          )}
        
        {/* Quick Actions */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}>
          {onQuickView && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onQuickView(product);
              }}
              className="bg-white rounded-full p-2 shadow-md hover:bg-pink-50 hover:text-pink-500 transition-colors"
              data-testid="quick-view-button"
            >
              <Eye size={20} />
            </button>
          )}
          <button
            onClick={addToWishlist}
            className="bg-white rounded-full p-2 shadow-md hover:bg-pink-50 hover:text-pink-500 transition-colors"
            data-testid="quick-add-wishlist"
          >
            <Heart size={20} />
          </button>
        </div>

        {/* Quick Add to Cart */}
        <div className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
          isHovered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}>
          <Button
            onClick={addToCart}
            className="w-full bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg"
            data-testid="quick-add-cart"
            aria-label="إضافة المنتج إلى السلة"
          >
            <ShoppingCart size={18} className="ml-2" />
            إضافة للسلة
          </Button>
        </div>
      </div>
      </Link>

      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid="product-card-name" itemProp="name">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-2" itemProp="aggregateRating" itemScope itemType="https://schema.org/AggregateRating">
          <meta itemProp="ratingValue" content={product.rating} />
          <meta itemProp="bestRating" content="5" />
          <meta itemProp="reviewCount" content={product.reviews_count || 0} />
          <div className="flex items-center" aria-label={`التقييم ${product.rating} من 5`}>
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600" data-testid="product-card-reviews">({product.reviews_count || 0})</span>
        </div>

        <div className="flex items-center justify-between" itemProp="offers" itemScope itemType="https://schema.org/Offer">
          <meta itemProp="priceCurrency" content="USD" />
          <meta itemProp="price" content={product.price} />
          <meta itemProp="availability" content={product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"} />
          <span className="text-2xl font-bold text-pink-500" data-testid="product-card-price">
            ${product.price}
          </span>
          {product.stock > 0 ? (
            <span className="text-xs text-green-600" data-testid="product-card-stock" aria-label="متوفر في المخزون">متوفر</span>
          ) : (
            <span className="text-xs text-red-600" data-testid="product-card-out-of-stock" aria-label="نفذ من المخزون">نفذ من المخزون</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;