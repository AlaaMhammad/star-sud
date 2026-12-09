import { ArrowLeft, Star, Download, Users, Clock, Shield, CheckCircle, Sparkles, Phone, Mail, MapPin, Award, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'خدمة سريعة',
      description: 'احجز مساعدك المنزلي في دقائق واحصل على الخدمة في الوقت المحدد'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'موثوق ومؤمن',
      description: 'جميع المساعدين مدربون ومؤمنون بالكامل لراحة بالك'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'جودة عالية',
      description: 'نضمن لك أعلى مستويات الجودة في الخدمة والاحترافية'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'فريق محترف',
      description: 'مساعدون مدربون على أعلى المستويات لخدمتك'
    }
  ];

  const services = [
    {
      icon: '🏠',
      name: 'تنظيف منزلي',
      price: '150 ر.س/ساعة',
      description: 'ت��ظيف شامل لجميع أنحاء المنزل'
    },
    {
      icon: '👔',
      name: 'غسيل وكي',
      price: '100 ر.س/ساعة',
      description: 'غسيل وكي الملابس بعناية فائقة'
    },
    {
      icon: '📦',
      name: 'ترتيب وتنظيم',
      price: '120 ر.س/ساعة',
      description: 'تنظيم المنزل وترتيب الأغراض'
    },
    {
      icon: '✨',
      name: 'تنظيف عميق',
      price: '200 ر.س/ساعة',
      description: 'تنظيف عميق ومكثف للمنزل'
    },
    {
      icon: '❄️',
      name: 'خدمات موسمية',
      price: '180 ر.س/ساعة',
      description: 'خدمات خاصة للمناسبات والمواسم'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد السعيد',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'خدمة رائعة ومساعدين محترفين جداً! منزلي أصبح نظيفاً ومرتباً بشكل مثالي. أنصح الجميع بتجربة STAR SUD.'
    },
    {
      name: 'فاطمة المطيري',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'التطبيق سهل الاستخدا�� والحجز سريع جداً. الفريق ملتزم بالمواعيد ويقوم بعمل ممتاز. شكراً STAR SUD!'
    },
    {
      name: 'محمد العتيبي',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'أفضل تطبيق للمساعدة المنزلية في السعودية! السعر مناسب والجودة عالية. استخدمته أكثر من مرة وكل مرة تجربة ممتازة.'
    },
    {
      name: 'نورة القحطاني',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      comment: 'خدمة احترافية من البداية للنهاية. الفريق مدرب جيداً ويحترم الخصوصية. سأستمر في استخدام التطبيق بكل تأكيد.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'عميل راضٍ' },
    { number: '50,000+', label: 'خدمة مكتملة' },
    { number: '4.9', label: 'تقييم العملاء' },
    { number: '24/7', label: 'دعم متواصل' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50" dir="rtl">
      {/* Header / Navigation */}
      <header className="bg-white/80 backdrop-blur-md border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧽</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">STAR SUD</h1>
                <p className="text-xs text-gray-500">مساعد منزلي بالساعة</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-[#f08b59] transition-colors">المميزات</a>
              <a href="#services" className="text-gray-700 hover:text-[#f08b59] transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#f08b59] transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-[#f08b59] transition-colors">المدونة</Link>
              <a href="#contact" className="text-gray-700 hover:text-[#f08b59] transition-colors">تواصل معنا</a>
            </nav>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#3a0831] text-white px-6 py-2 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium"
            >
              ابدأ الآن
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-purple-100 px-4 py-2 rounded-full mb-6 border border-purple-200">
              <Sparkles className="w-4 h-4 text-[#240521]" />
              <span className="text-sm text-[#240521] font-medium">منزل نظيف في دقائق</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              مساعدك المنزلي<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f08b59] to-[#240521]">
                بكل سهولة
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              احجز مساعدين منزليين محترفين بالساعة. خدمة سريعة، موثوقة، وبأسعار مناسبة.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#3a0831] text-white px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl font-medium text-lg flex items-center gap-2"
              >
                احجز الآن
                <ArrowLeft className="w-5 h-5" />
              </button>
              <a
                href="#download"
                className="bg-white hover:bg-orange-50 text-gray-800 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg border-2 border-orange-200 flex items-center gap-2"
              >
                <Download className="w-5 h-5 text-[#f08b59]" />
                حمل التطبيق
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 text-center border-2 border-orange-100 shadow-lg hover:shadow-xl transition-all">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#f08b59] to-[#240521] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا STAR SUD؟</h2>
            <p className="text-xl text-gray-600">نقدم لك أفضل تجربة للخدمة المنزلية</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100 hover:border-[#240521] transition-all shadow-lg hover:shadow-xl group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-xl text-gray-600">اختر الخدمة التي تناسب احتياجاتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-orange-100 hover:border-[#240521] transition-all shadow-lg hover:shadow-xl group">
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#f08b59] to-[#240521]">
                    {service.price}
                  </span>
                  <button
                    onClick={onGetStarted}
                    className="bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#3a0831] text-white px-4 py-2 rounded-lg transition-all text-sm font-medium"
                  >
                    احجز الآن
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">ماذا يقول عملاؤنا عن خدماتنا</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-orange-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#f08b59] text-[#f08b59]" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{testimonial.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-[#f08b59] to-[#240521]">
        <div className="max-w-4xl mx-auto text-center">
          <Download className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-4">حمل التطبيق الآن</h2>
          <p className="text-xl text-orange-100 mb-8">
            احصل على تجربة أفضل مع تطبيق STAR SUD على هاتفك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl font-medium text-lg flex items-center gap-3">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8" />
            </button>
            <button className="bg-white hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl font-medium text-lg flex items-center gap-3">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8" />
            </button>
          </div>
          <p className="text-orange-100 mt-6 text-sm">
            التطبيق متوفر قريباً على جميع المنصات
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-xl text-gray-600">نسعد بالرد على استفساراتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">الهاتف</h3>
                <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-100 flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-2">البريد الإلكتروني</h3>
                <p className="text-gray-600">info@starsud.shop</p>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-orange-100 shadow-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
                  <input
                    type="text"
                    placeholder="أدخل اسمك"
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-[#240521] focus:outline-none transition-all text-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-[#240521] focus:outline-none transition-all text-gray-700"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">الموضوع</label>
                <input
                  type="text"
                  placeholder="موضوع الرسالة"
                  className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-[#240521] focus:outline-none transition-all text-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
                <textarea
                  rows={5}
                  placeholder="اكتب رسالتك هنا..."
                  className="w-full bg-orange-50 rounded-xl py-3 px-4 border-2 border-orange-200 focus:border-[#240521] focus:outline-none transition-all text-gray-700 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#f08b59] to-[#240521] hover:from-[#e07a48] hover:to-[#3a0831] text-white py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#240521] to-[#3a0831] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🧽</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">STAR SUD</h3>
                  <p className="text-xs text-orange-200">مساعد منزلي بالساعة</p>
                </div>
              </div>
              <p className="text-purple-200 text-sm">
                منصتك المثالية للحصول على خدمات منزلية احترافية بكل سهولة
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li><a href="#features" className="hover:text-[#f08b59] transition-colors">المميزات</a></li>
                <li><a href="#services" className="hover:text-[#f08b59] transition-colors">الخدمات</a></li>
                <li><Link to="/blog" className="hover:text-[#f08b59] transition-colors">المدونة</Link></li>
                <li><a href="#contact" className="hover:text-[#f08b59] transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li>تنظيف منزلي</li>
                <li>غسيل وكي</li>
                <li>ترتيب وتنظيم</li>
                <li>تنظيف عميق</li>
                <li>خدمات موسمية</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li dir="ltr">+966 50 123 4567</li>
                <li>info@starsud.shop</li>
                <li>الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-purple-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-purple-200 text-sm">
                © 2026 STAR SUD. جميع الحقوق محفوظة
              </p>
              <p className="text-purple-200 text-sm">
                تم التطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#f08b59] hover:underline font-medium">Hoska Dev</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
