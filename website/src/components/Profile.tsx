import { User } from '../App';
import { UserCircle, HelpCircle, ArrowLeft, LogOut, Settings, FileText, Shield, Trash2 } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Compact Profile Header */}
      <div className="mb-6">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 relative overflow-hidden border-2 border-purple-200 shadow-lg">
          {/* Decorative circles */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-[#f08b59] to-[#e07a48] rounded-full opacity-20 blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#240521] to-[#3a0831] rounded-full opacity-30 blur-2xl"></div>
          
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl blur-md opacity-60"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-20 h-20 rounded-2xl border-3 border-white/50 object-cover"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-full p-2 border-2 border-white text-xl shadow-lg">
                🧽
              </div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-gray-800 mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm mb-3">{user.email}</p>
              <div className="flex gap-2">
                <div className="bg-gradient-to-r from-orange-100 to-purple-100 px-3 py-1 rounded-full border border-purple-200">
                  <span className="text-xs text-[#240521] font-medium">عضو مميز</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3">
        {/* Account Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-100">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">حسابي</h3>
          <div className="space-y-1">
            <button
              onClick={onAccountInfo}
              className="w-full flex items-center justify-between p-4 hover:bg-orange-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <UserCircle className="w-5 h-5 text-[#f08b59]" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">معلومات الحساب</p>
                  <p className="text-xs text-gray-500">عرض وتعديل بياناتك</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f08b59] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Support Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-100">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">الدعم والمساعدة</h3>
          <div className="space-y-1">
            <button
              onClick={onHelp}
              className="w-full flex items-center justify-between p-4 hover:bg-orange-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <HelpCircle className="w-5 h-5 text-[#f08b59]" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">المساعدة والدعم</p>
                  <p className="text-xs text-gray-500">الأسئلة الشائعة والمساعدة</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f08b59] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Legal Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-100">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">الشروط والسياسات</h3>
          <div className="space-y-1">
            <button
              onClick={onPrivacy}
              className="w-full flex items-center justify-between p-4 hover:bg-orange-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <Shield className="w-5 h-5 text-[#f08b59]" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">سياسة الخصوصية</p>
                  <p className="text-xs text-gray-500">كيف نحمي بياناتك</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f08b59] group-hover:-translate-x-1 transition-all" />
            </button>

            <button
              onClick={onTerms}
              className="w-full flex items-center justify-between p-4 hover:bg-orange-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <FileText className="w-5 h-5 text-[#f08b59]" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">شروط الاستخدام</p>
                  <p className="text-xs text-gray-500">القواعد والأحكام</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f08b59] group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>

        {/* Actions Section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border-2 border-orange-100">
          <h3 className="text-gray-700 text-sm font-bold mb-3 px-2">الإعدادات</h3>
          <div className="space-y-1">
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-between p-4 hover:bg-orange-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                  <LogOut className="w-5 h-5 text-[#f08b59]" />
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">تسجيل الخروج</p>
                  <p className="text-xs text-gray-500">الخروج من حسابك</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f08b59] group-hover:-translate-x-1 transition-all" />
            </button>

            <button
              onClick={onDeleteAccount}
              className="w-full flex items-center justify-between p-4 hover:bg-red-50 rounded-xl transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-right">
                  <p className="text-red-600 font-medium">حذف الحساب</p>
                  <p className="text-xs text-red-500">حذف حسابك نهائياً</p>
                </div>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-red-600 group-hover:-translate-x-1 transition-all" />
            </button>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-3xl">🧽</span>
          <p className="text-gray-800 font-bold">STAR SUD</p>
        </div>
        <p className="text-gray-500 text-xs mb-1">مساعد منزلي بالساعة</p>
        <p className="text-gray-400 text-xs">الإصدار 1.0.0</p>
        <p className="text-gray-400 text-xs mt-2">© 2026 جميع الحقوق محفوظة</p>
      </div>
    </div>
  );
}