interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg p-4">
            <p className="text-sm text-[#240521]">
              <strong>آخر تحديث:</strong> 5 فبراير 2026
            </p>
            <p className="text-sm text-[#f08b59] mt-2">
              مرحباً بك في STAR SUD. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق STAR SUD، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              STAR SUD هو تطبيق لحجز خدمات المساعد المنزلي والتنظيف المحترف في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تنظيف منزلي شامل لجميع أنحاء المنزل</li>
              <li>خدمات غسيل وكي الملابس باحترافية</li>
              <li>ترتيب وتنظيم الخزائن والمساحات</li>
              <li>تنظيف عميق للأرضيات والزجاج والستائر</li>
              <li>خدمات موسمية وتنظيف المكيفات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>��جب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>يجب إبلاغنا بأي متطلبات خاصة أو مناطق حساسة</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي بالساعة</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تشمل خدمة المساعد ومواد التنظيف الأساسية</li>
                <li>جميع الأسعار شاملة لضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 30% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 60% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام المساعدين المنزليين وطاقم العمل</li>
              <li>توف��ر الوصول للمناطق المطلوب تنظيفها</li>
              <li>التواجد في الموعد المحدد للحجز</li>
              <li>إبلاغنا بأي مناطق حساسة أو متطلبات خاصة</li>
              <li>عدم طلب أي خدمات غير قانونية أو غير أخلاقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. مسؤولية المساعد المنزلي</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جميع المساعدين معتمدون ولديهم تدريب احترافي</li>
              <li>المساعدون ملتزمون بمعايير النظافة والسلامة</li>
              <li>المساعد مسؤول عن استخدام مواد التنظيف الآمنة</li>
              <li>المساعدون مؤمّنون ضد الحوادث والأضرار</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>أنت مسؤول عن حماية الممتلكات القيمة أثناء التنظيف</li>
              <li>نوصي بإبلاغ المساعد بأي أسطح حساسة أو قطع قيمة</li>
              <li>لسنا مسؤولين عن أي أضرار لم يتم إبلاغنا عنها مسبقاً</li>
              <li>قد يتم تعديل نطاق الخدمة حسب الوقت المتاح</li>
              <li>نحن لا نضمن توفر جميع المساعدين في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. المواد والمعدات</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>المساعد يحضر معه مواد التنظيف الأساسية</li>
              <li>يمكنك طلب استخدام مواد تنظيف محددة من اختيارك</li>
              <li>يجب إبلاغنا بأي حساسية من مواد تنظيف معينة</li>
              <li>نحتفظ بالحق في رفض استخدام مواد غير آمنة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التصوير والنشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً للخدمات المنفذة لأغراض تسويقية</li>
              <li>بموافقتك، يمكننا نشر صور الخدمات في مواد ترويجية</li>
              <li>يمكنك طلب عدم نشر أي صور بإبلاغنا مسبقاً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-2 border-[#f08b59] rounded-lg p-4">
              <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> support@starsud.site</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 123 789</p>
              <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> starsud.site</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              🧽 STAR SUD - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}