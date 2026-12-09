import { useState } from 'react';
import { Mail, ChevronRight, CheckCircle } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      onBack();
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-[#f08b59] flex items-center gap-2 transition-colors bg-white/40 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🧽</span>
              </div>
            </div>
          </div>
          <h2 className="text-gray-800 mb-2">استعادة كلمة المرور</h2>
          <p className="text-gray-600">STAR SUD</p>
        </div>

        {/* Reset Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-gray-700 text-center mb-6">
                أدخل بريدك الإلكتروني وسنرسل لك رابط لإعادة تعيين كلمة المرور
              </p>

              {/* Email Field */}
              <div>
                <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#f08b59]" />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="w-full bg-orange-50 rounded-xl py-4 px-4 border-2 border-orange-200 focus:border-[#f08b59] focus:outline-none transition-all text-gray-700"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#1a0418] text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                إرسال رابط الاستعادة
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-full p-4">
                  <CheckCircle className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-gray-800">تم إرسال الرابط!</h3>
              <p className="text-gray-600 text-sm">
                تحقق من بريدك الإلكتروني لإعادة تعيين كلمة المرور
              </p>
            </div>
          )}
        </div>

        {/* Back to Login */}
        <div className="text-center mt-6">
          <button
            onClick={onBack}
            className="text-gray-600 hover:text-[#f08b59] text-sm transition-colors"
          >
            العودة لتسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}