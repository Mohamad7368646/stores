import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ReviewsSection = ({ reviews = [], productId }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmitReview = (e) => {
    e.preventDefault();
    toast.success("شكراً لتقييمك! سيتم مراجعته ونشره قريباً.");
    setShowReviewForm(false);
    setComment("");
    setRating(5);
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8" data-testid="reviews-section">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold mb-2" data-testid="reviews-title">تقييمات العملاء</h3>
          {reviews.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={i < Math.floor(averageRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold" data-testid="average-rating">{averageRating}</span>
              <span className="text-gray-600" data-testid="reviews-count">({reviews.length} تقييم)</span>
            </div>
          )}
        </div>
        <Button
          onClick={() => setShowReviewForm(!showReviewForm)}
          variant="outline"
          className="rounded-full"
          data-testid="write-review-button"
        >
          اكتبي تقييمك
        </Button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-gray-50 rounded-xl" data-testid="review-form">
          <div className="mb-4">
            <label className="block font-semibold mb-2">التقييم</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                  data-testid={`star-${star}`}
                >
                  <Star
                    size={32}
                    className={star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-2">تعليقك</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="شاركينا رأيك في المنتج..."
              rows={4}
              className="w-full"
              required
              data-testid="review-comment-input"
            />
          </div>
          <div className="flex gap-3">
            <Button type="submit" className="bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full" data-testid="submit-review">
              إرسال التقييم
            </Button>
            <Button type="button" variant="outline" onClick={() => setShowReviewForm(false)} className="rounded-full" data-testid="cancel-review">
              إلغاء
            </Button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-12 text-gray-500" data-testid="no-reviews">
          لا توجد تقييمات بعد. كوني أول من يقيم هذا المنتج!
        </div>
      ) : (
        <div className="space-y-6" data-testid="reviews-list">
          {reviews.map((review, index) => (
            <div key={index} className="border-b border-gray-200 pb-6 last:border-0" data-testid={`review-${index}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold" data-testid={`reviewer-name-${index}`}>{review.user}</span>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 mb-3" data-testid={`review-comment-${index}`}>{review.comment}</p>
              <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-pink-500 transition-colors">
                <ThumbsUp size={16} />
                مفيد
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;