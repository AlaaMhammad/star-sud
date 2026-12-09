import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Info, Shield } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [activeCategory, setActiveCategory] = useState('general');
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f08b59] to-[#240521] p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                🧽
              </div>
              <h1 className="text-white text-xl font-bold">المساعدة والدعم</h1>
            </div>
            <p className="text-orange-100 text-sm">الأسئلة الشائعة والمساعدة</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-br from-[#f08b59] to-[#e07a48] p-5 rounded-2xl text-white hover:from-[#e07a48] hover:to-[#d06937] transition-all shadow-lg active:scale-95">
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">اتصل بنا</p>
          </button>
          <button className="bg-gradient-to-br from-green-500 to-green-600 p-5 rounded-2xl text-white hover:from-green-600 hover:to-green-700 transition-all shadow-lg active:scale-95">
            <MessageSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">واتساب</p>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border-2 border-orange-100">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory('general')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'general'
                  ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-orange-50'
              }`}
            >
              عام
            </button>
            <button
              onClick={() => setActiveCategory('booking')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'booking'
                  ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-orange-50'
              }`}
            >
              الحجز
            </button>
            <button
              onClick={() => setActiveCategory('payment')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-[#f08b59] to-[#240521] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-orange-50'
              }`}
            >
              الدفع
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {activeCategory === 'general' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز مساعد منزلي؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز مساعد منزلي من خلال الضغط على زر "احجز الآن" في الشاشة الرئيسية، ثم اختيار نوع الخدمة (تنظيف منزلي، غسيل وكي، ترتيب وتنظيم، تنظيف عميق، أو خدمات موسمية) وملء عدد المساعدين والمدة بالساعات والتاريخ والعنوان.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي أنواع الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 5 أنواع من الخدمات: تنظيف منزلي (150 ر.س/ساعة)، غسيل وكي (100 ر.س/ساعة)، ترتيب وتنظيم (120 ر.س/ساعة)، تنظيف عميق (200 ر.س/ساعة)، وخدمات موسمية (180 ر.س/ساعة). جميع الأسعار شاملة الضريبة 15%.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني ��لغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء قبل 24-48 ساعة يتطلب رسوم 30%، وأقل من 24 ساعة يتطلب رسوم 60% من قيمة الحجز.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل السعر يشمل مواد التنظيف؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع أسعارنا تشمل خدمة المساعد المنزلي ومواد التنظيف الأساسية والمعدات اللازمة. إذا كان لديك تفضيلات خاصة لمواد تنظيف معينة، يمكنك طلب استخدامها.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني طلب خدمة مخصصة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك تحديد متطلباتك الخاصة في حقل الملاحظات عند الحجز. مساعدونا سيعملون معك لتنفيذ الخدمة حسب احتياجاتك وتفضيلاتك الخاصة.</p>
                  </div>
                </details>
                <details key={5} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل المساعدون معتمدون ومدربون؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع مساعدينا المنزليين معتمدون ولديهم تدريب احترافي في جميع خدمات التنظيف والترتيب. كما أنهم مؤمنون ضد الحوادث ولديهم خبرة واسعة في تقديم خدمات منزلية عالية الجودة.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'booking' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف يتم احتساب السعر؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يتم احتساب السعر بناءً على: نوع الخدمة × عدد الساعات × عدد المساعدين + ضريبة القيمة المضافة 15%. السعر النهائي يظهر لك قبل تأكيد الحجز.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي الحد الأدنى لساعات الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">الحد الأدنى يختلف حسب نوع الخدمة: تنظيف منزلي وغسيل وكي (ساعتان)، ترتيب وخدمات موسمية (3 ساعات)، وتنظيف عميق (4 ساعات).</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني تعديل الحجز بعد التأكيد؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك تعديل الحجز قبل 24 ساعة من موعد الخدمة من خلال صفحة "حجوزاتي". التعديلات تشمل التاريخ والوقت وعدد المساعدين والمدة.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كم تستغرق الخدمة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">مدة الخدمة تختلف حسب اختيارك: تنظيف منزلي (2-4 ساعات)، غسيل وكي (2-4 ساعات)، ترتيب وتنظيم (3-5 ساعات)، تنظيف عميق (4-8 ساعات)، وخدمات موسمية (3-5 ساعات).</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يجب أن أكون موجوداً في المنزل؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، ننصح بالتواجد في بداية الخدمة لتوجيه المساعد وتحديد الأولويات، ولكن ليس من الضروري البقاء طوال مدة الخدمة.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'payment' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي طرق الدفع المتاحة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">حالياً نوفر الدفع النقدي عند بدء الخدمة. السعر النهائي يشمل جميع المواد والمعدات وخدمة المساعد وضريبة القيمة المضافة 15%.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">متى يتم الدفع؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يتم الدفع النقدي عند وصول المساعد وقبل بدء الخدمة. سيتم إصدار فاتورة رسمية بالمبلغ المدفوع.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل توجد رسوم إضافية؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">لا توجد رسوم إضافية أو خفية. السعر المعروض عند الحجز هو السعر النهائي شامل كل شيء بما في ذلك الضريبة 15%.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني الحصول على فاتورة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، سيتم إصدار فاتورة ضريبية رسمية بعد كل حجز. يمكنك الوصول إلى جميع فواتيرك من صفحة "حجوزاتي".</p>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#f08b59]" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@starsud.site</p>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 123 789</p>
              </div>
            </div>
            
            <div className="bg-orange-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-[#f08b59]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="https://starsud.site" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-[#f08b59] hover:text-[#e07a48] font-medium hover:underline"
                >
                  starsud.site
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#f08b59] rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800 font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl shadow-lg">
            🧽
          </div>
          <p className="text-gray-800 font-medium mb-1">STAR SUD</p>
          <p className="text-sm text-gray-600">مساعد منزلي بالساعة</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}