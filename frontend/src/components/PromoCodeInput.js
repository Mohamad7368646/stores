import { useState } from "react";
import { Tag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const PromoCodeInput = ({ onApply }) => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    if (!code.trim()) {
      toast.error("الرجاء إدخال كود الخصم");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock promo codes
      const validCodes = {
        "SAVE10": 10,
        "SAVE20": 20,
        "WELCOME": 15
      };

      if (validCodes[code.toUpperCase()]) {
        setApplied(true);
        toast.success(`تم تطبيق الخصم ${validCodes[code.toUpperCase()]}%! 🎉`);
        if (onApply) onApply(validCodes[code.toUpperCase()]);
      } else {
        toast.error("كود الخصم غير صحيح");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 mb-4" data-testid="promo-code-section">
      <div className="flex items-center gap-2 mb-3">
        <Tag className="text-pink-500" size={20} />
        <h3 className="font-semibold">لديك كود خصم؟</h3>
      </div>
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="أدخل الكود هنا"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          disabled={applied || loading}
          className="flex-1"
          data-testid="promo-code-input"
        />
        <Button
          onClick={handleApply}
          disabled={applied || loading}
          className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-6"
          data-testid="apply-promo-button"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : applied ? (
            "تم التطبيق"
          ) : (
            "تطبيق"
          )}
        </Button>
      </div>
      {applied && (
        <p className="text-sm text-green-600 mt-2" data-testid="promo-applied-message">
          ✓ تم تطبيق كود الخصم بنجاح
        </p>
      )}
      <p className="text-xs text-gray-500 mt-2">
        أكواد تجريبية: SAVE10, SAVE20, WELCOME
      </p>
    </div>
  );
};

export default PromoCodeInput;