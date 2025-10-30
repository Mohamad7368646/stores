import { useState, useContext } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, Heart, ShoppingCart, Star, Plus, Minus } from "lucide-react";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import axios from "axios";
import { Link } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { user } = useContext(AuthContext);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const addToCart = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      await axios.post(`${API}/cart`, {
        product_id: product.id,
        quantity: quantity
      }, { withCredentials: true });
      toast.success("تمت إضافة المنتج إلى السلة!");
      onClose();
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("فشل إضافة المنتج");
    }
  };

  const addToWishlist = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }

    try {
      await axios.post(`${API}/wishlist/${product.id}`, {}, { withCredentials: true });
      toast.success("تمت إضافة المنتج إلى المفضلة!");
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      toast.error("فشل إضافة المنتج");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="quick-view-modal">
        <DialogHeader>
          <DialogTitle className="sr-only">عرض سريع</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="quick-view-main-image"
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
                  data-testid={`quick-view-thumbnail-${index}`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h2 className="text-2xl font-bold mb-2" data-testid="quick-view-product-name">
              {product.name}
            </h2>
            
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.reviews_count} تقييم)</span>
            </div>

            <div className="text-3xl font-bold text-pink-500 mb-4" data-testid="quick-view-price">
              ${product.price}
            </div>

            <p className="text-gray-600 mb-6" data-testid="quick-view-description">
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
                  data-testid="quick-view-decrease-quantity"
                >
                  <Minus size={18} />
                </Button>
                <span className="text-xl font-semibold w-12 text-center" data-testid="quick-view-quantity">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="rounded-full"
                  data-testid="quick-view-increase-quantity"
                >
                  <Plus size={18} />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-4">
              <Button
                onClick={addToCart}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 rounded-full"
                data-testid="quick-view-add-to-cart"
              >
                <ShoppingCart className="ml-2" size={20} />
                إضافة إلى السلة
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={addToWishlist}
                className="rounded-full w-14 h-14"
                data-testid="quick-view-add-to-wishlist"
              >
                <Heart size={24} />
              </Button>
            </div>

            <Link to={`/products/${product.id}`} onClick={onClose}>
              <Button variant="outline" className="w-full rounded-full" data-testid="quick-view-full-details">
                عرض التفاصيل الكاملة
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QuickViewModal;