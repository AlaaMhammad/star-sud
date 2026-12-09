import { Order } from '../App';
import { Clock, MapPin, Users, TrendingUp, Award, Sparkles, ArrowRight, Calendar, Phone, Star, Home as HomeIcon, Shirt, FolderKanban, Droplets, Snowflake, Play, CheckCircle, AlertCircle } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'house-cleaning': return 'تنظيف منزلي';
      case 'wash-iron': return 'غسيل وكي';
      case 'organize': return 'ترتيب وتنظيم';
      case 'deep-cleaning': return 'تنظيف عميق';
      case 'seasonal-service': return 'خدمات موسمية';
      default: return 'خدمة تنظيف';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'house-cleaning': return <HomeIcon className="w-5 h-5" />;
      case 'wash-iron': return <Shirt className="w-5 h-5" />;
      case 'organize': return <FolderKanban className="w-5 h-5" />;
      case 'deep-cleaning': return <Droplets className="w-5 h-5" />;
      case 'seasonal-service': return <Snowflake className="w-5 h-5" />;
      default: return <span className="text-2xl">🧽</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Compact Header */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-purple-200 sticky top-0 z-20">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧽</span>
              </div>
              <div>
                <h1 className="text-gray-900 text-lg font-bold">STAR SUD</h1>
                <p className="text-xs text-gray-500">مساعد منزلي بالساعة</p>
              </div>
            </div>
            <button className="w-10 h-10 bg-gradient-to-br from-orange-100 to-purple-100 rounded-lg flex items-center justify-center hover:from-orange-200 hover:to-purple-200 transition-all border border-purple-200">
              <Phone className="w-5 h-5 text-[#240521]" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 space-y-5 pt-5">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-br from-[#f08b59] via-[#e07a48] to-[#240521] rounded-lg overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-white text-xl font-bold mb-2">منزل نظيف ومرتب! 🧽</h2>
                <p className="text-orange-100 text-sm mb-4">
                  مساعدين محترفين • خدمة سريعة ومميزة
                </p>
                <button
                  onClick={onSelectService}
                  className="bg-white text-[#f08b59] rounded-lg px-6 py-3 font-medium hover:bg-orange-50 transition-all flex items-center gap-2 group"
                >
                  <span>احجز الآن</span>
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-[#f08b59]" />
              <span className="text-xs text-gray-600">إجمالي الطلبات</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
          
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-[#240521]" />
              <span className="text-xs text-gray-600">المكتملة</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{completedOrders.length}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="text-gray-900 text-base font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#f08b59]" />
            خدماتنا المميزة
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#f08b59] to-[#e07a48] rounded-xl p-4 text-white hover:shadow-lg transition-all group"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <HomeIcon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">تنظيف منزلي</span>
              </div>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#240521] to-[#3a0831] rounded-xl p-4 text-white hover:shadow-lg transition-all group"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Shirt className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">غسيل وكي</span>
              </div>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#e07a48] to-[#d06937] rounded-xl p-4 text-white hover:shadow-lg transition-all group"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Droplets className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">تنظيف عميق</span>
              </div>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#3a0831] to-[#500b41] rounded-xl p-4 text-white hover:shadow-lg transition-all group"
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FolderKanban className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">ترتيب وتنظيم</span>
              </div>
            </button>
          </div>
        </div>

        {/* Pending Orders */}
        {pendingOrders.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-gray-900 text-base font-bold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#f08b59]" />
                حجوزاتك القادمة ({pendingOrders.length})
              </h3>
              <button 
                onClick={onViewHistory}
                className="text-sm text-[#f08b59] hover:text-[#e07a48] font-medium"
              >
                عرض الكل
              </button>
            </div>

            <div className="space-y-3">
              {pendingOrders.slice(0, 2).map((order) => (
                <div key={order.id} className="bg-white/40 backdrop-blur-sm rounded-xl p-4 border border-orange-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white">
                        {getServiceIcon(order.serviceType)}
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-bold text-sm">{getServiceName(order.serviceType)}</h4>
                        <p className="text-xs text-gray-500">{order.details}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      order.status === 'pending' 
                        ? 'bg-orange-100 text-[#f08b59]' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status === 'pending' ? 'قيد الانتظار' : 'جارٍ التنفيذ'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#f08b59]" />
                      <span>{order.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#f08b59]" />
                      <span>{order.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Why Choose Us */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-orange-200">
          <h3 className="text-gray-900 font-bold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#f08b59]" />
            لماذا STAR SUD؟
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div>
                <h4 className="text-gray-900 font-medium text-sm">مساعدين محترفين</h4>
                <p className="text-xs text-gray-600">فريق مدرب على أعلى مستوى</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div>
                <h4 className="text-gray-900 font-medium text-sm">أسعار مناسبة</h4>
                <p className="text-xs text-gray-600">أفضل الأسعار في السوق</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div>
                <h4 className="text-gray-900 font-medium text-sm">خدمة سريعة</h4>
                <p className="text-xs text-gray-600">في الوقت المحدد دائماً</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}