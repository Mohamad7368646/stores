import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Mail, Lock, User, Eye, EyeOff, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthContext } from "@/App";
import { toast } from "sonner";
import SEO from "@/components/SEO";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CustomAuthPage = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");

  const validateEmail = (email) => {
    return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!email || !password) {
      toast.error("الرجاء ملء جميع الحقول المطلوبة");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("البريد الإلكتروني غير صحيح");
      return;
    }

    if (password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    if (!isLogin) {
      if (!name.trim()) {
        toast.error("الرجاء إدخال الاسم");
        return;
      }
      if (password !== confirmPassword) {
        toast.error("كلمات المرور غير متطابقة");
        return;
      }
    }

    setLoading(true);

    try {
      if (isLogin) {
        // Login
        const response = await axios.post(`${API}/auth/login`, {
          email,
          password
        }, { withCredentials: true });

        if (response.data.user) {
          setUser(response.data.user);
          toast.success("تم تسجيل الدخول بنجاح!");
          navigate('/');
        }
      } else {
        // Register
        const response = await axios.post(`${API}/auth/register`, {
          name,
          email,
          password
        }, { withCredentials: true });

        if (response.data.user) {
          setUser(response.data.user);
          toast.success("تم إنشاء الحساب بنجاح!");
          navigate('/');
        }
      }
    } catch (error) {
      console.error("Auth error:", error);
      const errorMessage = error.response?.data?.detail || 
                          (isLogin ? "فشل تسجيل الدخول. تحقق من البريد وكلمة المرور" : "فشل إنشاء الحساب");
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 flex items-center justify-center py-12 px-4">
      <SEO 
        title={isLogin ? "تسجيل الدخول - FEMME LUXE" : "إنشاء حساب جديد - FEMME LUXE"}
        description="سجلي دخولك أو أنشئي حساباً جديداً للاستمتاع بالتسوق في FEMME LUXE"
      />

      <div className="w-full max-w-md">
        {/* Logo & Welcome */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mb-4 shadow-lg">
            <ShoppingBag className="text-white" size={40} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2" style={{fontFamily: 'Playfair Display, serif'}}>
            FEMME LUXE
          </h1>
          <p className="text-gray-600 flex items-center justify-center gap-2">
            <Sparkles size={16} className="text-pink-500" />
            {isLogin ? "أهلاً بعودتك!" : "انضمي إلينا اليوم"}
            <Sparkles size={16} className="text-pink-500" />
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full -ml-12 -mb-12 opacity-50"></div>

          <div className="relative z-10">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-full">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 rounded-full font-semibold transition-all ${
                  isLogin 
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 rounded-full font-semibold transition-all ${
                  !isLogin 
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-md" 
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                حساب جديد
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    الاسم الكامل
                  </label>
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="أدخلي اسمك الكامل"
                      className="pr-12 py-6 rounded-xl border-2 focus:border-pink-500 transition-all"
                      disabled={loading}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@email.com"
                    className="pr-12 py-6 rounded-xl border-2 focus:border-pink-500 transition-all"
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pr-12 pl-12 py-6 rounded-xl border-2 focus:border-pink-500 transition-all"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    تأكيد كلمة المرور
                  </label>
                  <div className="relative">
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="pr-12 pl-12 py-6 rounded-xl border-2 focus:border-pink-500 transition-all"
                      disabled={loading}
                    />
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-pink-500 focus:ring-pink-500" />
                    <span className="text-gray-600">تذكرني</span>
                  </label>
                  <button type="button" className="text-pink-500 hover:text-pink-600 font-semibold">
                    نسيت كلمة المرور؟
                  </button>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white py-6 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    جاري المعالجة...
                  </span>
                ) : (
                  isLogin ? "تسجيل الدخول" : "إنشاء حساب"
                )}
              </Button>
            </form>

            {/* Switch Mode */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                {isLogin ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"}
                {" "}
                <button
                  onClick={switchMode}
                  className="text-pink-500 font-semibold hover:text-pink-600 transition-colors"
                >
                  {isLogin ? "سجلي الآن" : "سجلي الدخول"}
                </button>
              </p>
            </div>

            {/* Benefits for Register */}
            {!isLogin && (
              <div className="mt-8 pt-6 border-t">
                <p className="text-sm text-gray-500 text-center mb-3">مميزات الانضمام:</p>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
                    <span>عروض وخصومات حصرية</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
                    <span>تتبع طلباتك بسهولة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
                    <span>قائمة المفضلة الشخصية</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900 font-semibold transition-colors"
          >
            ← العودة للصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomAuthPage;
