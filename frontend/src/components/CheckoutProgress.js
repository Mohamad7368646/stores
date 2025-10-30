import { Check } from "lucide-react";

const steps = [
  { id: 1, name: "السلة", path: "/cart" },
  { id: 2, name: "معلومات الشحن", path: "/checkout/shipping" },
  { id: 3, name: "الدفع", path: "/checkout/payment" },
  { id: 4, name: "تأكيد الطلب", path: "/checkout/review" }
];

const CheckoutProgress = ({ currentStep }) => {
  return (
    <div className="mb-8" data-testid="checkout-progress">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${
                  currentStep > step.id
                    ? "bg-green-500 text-white"
                    : currentStep === step.id
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white ring-4 ring-pink-200"
                    : "bg-gray-200 text-gray-500"
                }`}
                data-testid={`step-${step.id}`}
              >
                {currentStep > step.id ? (
                  <Check size={20} />
                ) : (
                  <span className="font-bold">{step.id}</span>
                )}
              </div>
              <span
                className={`text-xs md:text-sm mt-2 text-center ${
                  currentStep >= step.id ? "font-semibold text-gray-900" : "text-gray-500"
                }`}
              >
                {step.name}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-2 transition-all ${
                  currentStep > step.id
                    ? "bg-green-500"
                    : currentStep === step.id
                    ? "bg-gradient-to-r from-pink-500 to-purple-500"
                    : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutProgress;