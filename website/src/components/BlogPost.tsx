import { Link, useParams } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { Calendar, Clock, ChevronRight, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-50 via-amber-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link
            to="/blog"
            className="text-[#f08b59] hover:underline flex items-center gap-2 justify-center"
          >
            <ChevronRight className="w-5 h-5" />
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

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
              to="/blog"
              className="text-gray-700 hover:text-[#f08b59] transition-colors flex items-center gap-2"
            >
              <ChevronRight className="w-5 h-5" />
              <span>المدونة</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-gradient-to-r from-[#f08b59] to-[#240521] text-white px-4 py-2 rounded-lg text-sm font-medium mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Author Info */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 mb-8 border-2 border-orange-100 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">HD</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{post.author}</h3>
                  <p className="text-gray-600 text-sm">
                    شركة تطوير تطبيقات متخصصة •{' '}
                    <a
                      href="https://hoskadev.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f08b59] hover:underline"
                    >
                      hoskadev.com
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-colors">
                  <Share2 className="w-5 h-5 text-[#f08b59]" />
                </button>
                <button className="w-10 h-10 bg-orange-100 hover:bg-orange-200 rounded-lg flex items-center justify-center transition-colors">
                  <Bookmark className="w-5 h-5 text-[#f08b59]" />
                </button>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-orange-100 shadow-lg prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-4xl font-bold text-gray-900 mb-6 mt-8">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-3xl font-bold text-gray-900 mb-4 mt-8 pb-2 border-b-2 border-orange-200">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 mt-6">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="text-gray-700 leading-relaxed mb-4 text-lg">{children}</p>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f08b59] hover:text-[#240521] font-medium underline decoration-2 decoration-[#f08b59] hover:decoration-[#240521] transition-colors"
                  >
                    {children}
                  </a>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside space-y-2 mb-4 mr-4">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-2 mb-4 mr-4">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="text-gray-700 leading-relaxed">{children}</li>
                ),
                code: ({ children, className }) => {
                  const isInline = !className;
                  return isInline ? (
                    <code className="bg-orange-100 text-[#240521] px-2 py-1 rounded font-mono text-sm">
                      {children}
                    </code>
                  ) : (
                    <code className={`${className} block bg-gray-900 text-green-400 p-6 rounded-xl overflow-x-auto font-mono text-sm leading-relaxed`}>
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => (
                  <pre className="mb-6 mt-6">{children}</pre>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-gray-900">{children}</strong>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-r-4 border-[#f08b59] bg-orange-50 p-4 my-6 rounded-lg">
                    {children}
                  </blockquote>
                ),
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          {/* CTA Box */}
          <div className="mt-12 bg-gradient-to-br from-[#f08b59] to-[#240521] rounded-2xl p-8 text-center shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-3">
              أعجبك المقال؟
            </h3>
            <p className="text-orange-100 mb-6">
              تابع المزيد من المقالات التقنية من Hoska Dev
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-orange-50 text-gray-900 px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium inline-flex items-center justify-center gap-2"
              >
                زر موقع Hoska Dev
                <ArrowLeft className="w-5 h-5" />
              </a>
              <Link
                to="/blog"
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-xl transition-all font-medium border-2 border-white/50"
              >
                المزيد من المقالات
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">مقالات ذات صلة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts
                .filter(p => p.id !== post.id)
                .slice(0, 2)
                .map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.id}`}
                    className="group bg-white/60 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-orange-100 hover:border-[#240521] transition-all shadow-lg hover:shadow-xl"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-gray-900 mb-2 group-hover:text-[#f08b59] transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h4>
                      <p className="text-gray-600 text-sm line-clamp-2">{relatedPost.excerpt}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#240521] to-[#3a0831] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-purple-200 mb-2">
            تم التطوير بواسطة{' '}
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f08b59] hover:underline font-medium"
            >
              Hoska Dev
            </a>
          </p>
          <p className="text-purple-300 text-sm">
            © 2026 STAR SUD. جميع الحقوق محفوظة
          </p>
        </div>
      </footer>
    </div>
  );
}
