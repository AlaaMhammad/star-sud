import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onBackToWebsite?: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onBackToWebsite, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@starsud.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back to Website Button */}
        {onBackToWebsite && (
          <div className="mb-6 flex justify-center">
            <button
              onClick={onBackToWebsite}
              className="flex items-center gap-2 text-gray-600 hover:text-[#f08b59] transition-colors bg-white/60 backdrop-blur-sm px-6 py-3 rounded-xl shadow-lg hover:shadow-xl border-2 border-orange-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">العودة للموقع</span>
            </button>
          </div>
        )}

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-6xl">🧽</span>
              </div>
            </div>
          </div>
          <h1 className="text-gray-800 mb-2">STAR SUD</h1>
          <p className="text-gray-600">مساعد منزلي بالساعة</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-[#f08b59] rounded-2xl p-4 animate-fade-in">
                <div className="flex items-center gap-2 text-[#240521]">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@starsud.shop"
                className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#240521] focus:outline-none transition-all text-gray-700"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-[#240521] to-[#f08b59] rounded-lg flex items-center justify-center">
                  <Lock className="w-4 h-4 text-white" />
                </div>
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#f08b59] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#f08b59] border-gray-300 rounded focus:ring-[#f08b59]" 
                />
                <span className="text-gray-700">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#f08b59] hover:text-[#e07a48] font-medium transition-colors" 
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#1a0418] text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Or Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1">
            <div className="w-full border-t-2 border-orange-200"></div>
          </div>
          <div>
            <span className="px-4 bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 text-gray-500 text-sm font-medium">أو</span>
          </div>
          <div className="flex-1">
            <div className="w-full border-t-2 border-orange-200"></div>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm mb-6">
            ليس لديك حساب؟{' '}
            <button 
              onClick={onSignUp}
              className="text-[#f08b59] hover:text-[#e07a48] font-medium transition-colors" 
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}