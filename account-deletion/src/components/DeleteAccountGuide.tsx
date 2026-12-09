import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/f1587bb8a430dbd1db07c5e11b07f87dc3b32873.png";
import step2Image from "figma:asset/e97daf29949f26f621bf6af3a6af58b5067c9ae6.png";
import step3Image from "figma:asset/fb7be23f2d00d3afadab2614436b31bb1a692954.png";
import logoImage from "figma:asset/d04a74d8534d751d4bc7d446c59ca549a74cd0b9.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"الحساب\" البرتقالية (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة الحساب، قم بالتمرير للأسفل حتى تصل إلى قسم "الإعدادات"، ستجد زر "تسجيل الخروج" وأسفله مباشرة زر "حذف الحساب" باللون الوردي الفاتح مع أيقونة سلة المهملات الحمراء. اضغط عليه للانتقال إلى مرحلة التأكيد.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة تحذير بعنوان "تحذير: حذف الحساب" تخبرك أنه سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء. اضغط على زر "حذف الحساب" الأحمر لتأكيد الحذف النهائي، أو اضغط "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(to bottom, #fef3e8, #fff5eb)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #F08B59, #240521)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="STAR SUD Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">STAR SUD 🧽</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-2xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #ffe5e5, #fff0f0)', borderRight: '4px solid #ff6b6b' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#e63946' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#c1121f' }}>تحذير هام</h3>
            <p style={{ color: '#c1121f' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك وطلباتك بشكل دائم من STAR SUD.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-shadow" style={{ border: '1px solid #ffe5d9' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #ff9a76, #ff7e5f)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#ff7e5f' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(to bottom right, #fff5f0, #ffe5d9)' }}>
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#ff7e5f' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}