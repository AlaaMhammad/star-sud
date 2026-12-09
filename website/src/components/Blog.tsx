import { Link } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft, Calendar, Clock, Tag, ChevronRight } from 'lucide-react';

export function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50" dir="rtl">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧽</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">STAR SUD</h1>
                <p className="text-xs text-gray-500">مساعد منزلي بالساعة</p>
              </div>
            </Link>
            <Link
              to="/"
              className="text-gray-700 hover:text-[#f08b59] transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-purple-100 px-4 py-2 rounded-full mb-6 border border-purple-200">
            <span className="text-2xl">📝</span>
            <span className="text-sm text-[#240521] font-medium">مدونة STAR SUD التقنية</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            مقالات تقنية من
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f08b59] to-[#240521]">
              Hoska Dev
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            استكشف أحدث المقالات عن تطوير التطبيقات، البرمجة، وأفضل الممارسات التقنية
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group"
              >
                <article className="bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-orange-100 hover:border-[#240521] transition-all shadow-lg hover:shadow-2xl h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="inline-block bg-gradient-to-r from-[#f08b59] to-[#240521] text-white px-3 py-1 rounded-lg text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#f08b59] transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-orange-100">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Author */}
                    <div className="mt-4 pt-4 border-t border-orange-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">HD</span>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{post.author}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">
            هل تحتاج مساعدة في مشروعك التقني؟
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            فريق Hoska Dev جاهز لمساعدتك في تطوير تطبيقك القادم
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-orange-50 text-gray-900 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg inline-flex items-center justify-center gap-2"
            >
              زر موقعنا
              <ArrowLeft className="w-5 h-5" />
            </a>
            <Link
              to="/"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl transition-all font-medium text-lg border-2 border-white/50"
            >
              جرب STAR SUD
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#240521] to-[#3a0831] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-purple-200 mb-2">
            جميع المقالات من إعداد فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#f08b59] hover:underline font-medium">Hoska Dev</a>
          </p>
          <p className="text-purple-300 text-sm">
            © 2026 STAR SUD. جميع الحقوق محفوظة
          </p>
        </div>
      </footer>
    </div>
  );
}
