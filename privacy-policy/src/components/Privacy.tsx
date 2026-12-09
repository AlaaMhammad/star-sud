export function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2 flex items-center justify-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-2xl">🧽</span>
        </div>
        <h1 className="text-gray-800 text-2xl font-bold">STAR SUD</h1>
      </div>

      <div className="mb-6">
        <h2 className="text-gray-800 text-center text-xl font-bold">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-200">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-100 to-purple-100 rounded-xl p-4 border-2 border-orange-200">
            <p className="text-sm text-[#240521]">
              <strong>آخر تحديث:</strong> 5 فبراير 2026
            </p>
            <p className="text-sm text-[#240521] mt-2">
              نحن في STAR SUD نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                1
              </div>
              البيانات التي نجمعها
            </h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>العنوان لتقديم الخدمات المنزلية</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تفاصيل الخدمات المحجوزة (تنظيف، غسيل، ترتيب)</li>
                <li>عدد المساعدين والساعات المطلوبة</li>
                <li>التاريخ والوقت المفضل</li>
                <li>متطلبات خاصة للخدمة</li>
                <li>سجل الحجوزات السابقة</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                2
              </div>
              كيف نستخدم بياناتك
            </h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تنفيذ وإدارة حجوزات خدمات التنظيف والترتيب</li>
              <li>التواصل معك بشأن حجوزاتك والتحديثات</li>
              <li>تحسين خدماتنا وتجربة المستخدم</li>
              <li>إرسال العروض الخاصة (يمكنك إلغاء الاشتراك في أي وقت)</li>
              <li>ضمان الأمان ومنع الاحتيال</li>
              <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                3
              </div>
              مشاركة البيانات
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>المساعدين المنزليين:</strong> لتنفيذ الخدمات المحجوزة في منزلك</li>
              <li><strong>مقدمي الخدمات:</strong> مثل خدمات الدفع والنقل (عند الحاجة)</li>
              <li><strong>الجهات القانونية:</strong> عند الطلب القانوني أو لحماية حقوقنا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                4
              </div>
              حماية البيانات
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نتخذ إجراءات أمنية صارمة لحماية بياناتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تشفير البيانات أثناء النقل والتخزين</li>
              <li>التخزين المحلي الآمن في جهازك (localStorage)</li>
              <li>وصول محدود للبيانات الشخصية</li>
              <li>مراجعة دورية لإجراءات الأمان</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                5
              </div>
              حقوقك
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>الوصول إلى بياناتك الشخصية وتحديثها</li>
              <li>حذف حسابك وجميع بياناتك</li>
              <li>سحب موافقتك على معالجة البيانات</li>
              <li>تقديم شكوى بشأن كيفية معالجة بياناتك</li>
              <li>إلغاء الاشتراك من الرسائل التسويقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                6
              </div>
              ملفات تعريف الارتباط (Cookies)
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم localStorage لحفظ تفضيلاتك وتسهيل تجربتك. يمكنك مسح هذه البيانات من خلال إعدادات المتصفح أو حذف حسابك من التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                7
              </div>
              المساعدين الشركاء
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نتعاون مع مساعدين منزليين محترفين ومعتمدين لتقديم خدماتنا. جميع المساعدين ملتزمون بحماية خصوصيتك ولا يحق لهم استخدام بياناتك إلا لتنفيذ الخدمة المتفق عليها.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                8
              </div>
              الأطفال
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا موجهة للأشخاص الذين تبلغ أعمارهم 18 عاماً فما فوق. لا نجمع عمداً معلومات من الأطفال دون سن 18 عاماً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                9
              </div>
              التغييرات على السياسة
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3 font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-lg flex items-center justify-center text-white text-sm font-bold">
                10
              </div>
              اتصل بنا
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-orange-100 to-purple-100 border-2 border-[#240521] rounded-xl p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> privacy@starsud.site</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 789</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> starsud.site</p>
            </div>
          </div>

          <div className="border-t border-orange-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              🧽 STAR SUD - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
