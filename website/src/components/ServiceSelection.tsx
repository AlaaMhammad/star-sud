import { ServiceType } from '../App';
import { Home, Shirt, FolderKanban, Droplets, Snowflake, Check, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'house-cleaning' as ServiceType,
      name: 'تنظيف منزلي',
      description: 'تنظيف شامل لجميع أنحاء المنزل',
      icon: Home,
      color: 'from-[#f08b59] via-[#e07a48] to-[#d06937]',
      bgPattern: 'from-[#f08b59]/10 to-[#e07a48]/5',
      features: ['تنظيف غرف النوم', 'تنظيف المطبخ', 'تنظيف الحمامات'],
      price: 'من 150 ر.س/ساعة'
    },
    {
      id: 'wash-iron' as ServiceType,
      name: 'غسيل وكي',
      description: 'خدمة غسيل وكي الملابس باحترافية',
      icon: Shirt,
      color: 'from-[#240521] via-[#3a0831] to-[#500b41]',
      bgPattern: 'from-[#240521]/10 to-[#3a0831]/5',
      features: ['غسيل الملابس', 'كي احترافي', 'ترتيب الملابس'],
      price: 'من 100 ر.س/ساعة'
    },
    {
      id: 'organize' as ServiceType,
      name: 'ترتيب وتنظيم',
      description: 'ترتيب وتنظيم الخزائن والغرف',
      icon: FolderKanban,
      color: 'from-[#f08b59] via-[#240521] to-[#3a0831]',
      bgPattern: 'from-[#f08b59]/10 to-[#240521]/5',
      features: ['ترتيب الخزائن', 'تنظيم المساحات', 'ترتيب المخزن'],
      price: 'من 120 ر.س/ساعة'
    },
    {
      id: 'deep-cleaning' as ServiceType,
      name: 'تنظيف عميق',
      description: 'تنظيف عميق للمنزل بالكامل',
      icon: Droplets,
      color: 'from-[#e07a48] via-[#d06937] to-[#c05826]',
      bgPattern: 'from-[#e07a48]/10 to-[#d06937]/5',
      features: ['تنظيف الأرضيات', 'تلميع الزجاج', 'تنظيف الستائر'],
      price: 'من 200 ر.س/ساعة'
    },
    {
      id: 'seasonal-service' as ServiceType,
      name: 'خدمات موسمية',
      description: 'خدمات تنظيف موسمية خاصة',
      icon: Snowflake,
      color: 'from-[#3a0831] via-[#500b41] to-[#240521]',
      bgPattern: 'from-[#3a0831]/10 to-[#500b41]/5',
      features: ['تنظيف المكيفات', 'تنظيف النوافذ', 'خدمات موسمية'],
      price: 'من 180 ر.س/ساعة'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">🧽</span>
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">اختر خدمتك المفضلة</h1>
            <p className="text-sm text-gray-600">اختر الخدمة المناسبة لاحتياجاتك</p>
          </div>
        </div>
      </div>

      {/* Services List - Full Width Cards */}
      <div className="space-y-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-98 group border-2 border-orange-100 hover:border-[#f08b59]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Gradient Section */}
              <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <pattern id={`pattern-${service.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white" opacity="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill={`url(#pattern-${service.id})`} />
                  </svg>
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <div className="text-right flex-1">
                      <h3 className="font-bold text-xl text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <ArrowRight className="w-6 h-6 text-white flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Bottom White Section */}
              <div className={`p-5 bg-gradient-to-br ${service.bgPattern}`}>
                {/* Features */}
                <div className="grid grid-cols-1 gap-2.5 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-[#f08b59]" />
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-orange-100">
                  <div className="text-[#f08b59] font-bold text-lg">{service.price}</div>
                  <div className={`bg-gradient-to-r ${service.color} text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-md group-hover:shadow-lg transition-shadow`}>
                    احجز الآن
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-lg border-2 border-orange-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1.5 text-lg">عرض خاص للعملاء الجدد!</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              احصل على خصم <span className="text-[#f08b59] font-bold">15%</span> على أول حجز لك مع STAR SUD! نظافة احترافية ومساعدين محترفين.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}