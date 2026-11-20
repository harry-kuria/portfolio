import React, { useState, useEffect } from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const mediumProfileUrl = 'https://medium.com/@harrisonkuria254';
  const mediumRssUrl = 'https://medium.com/feed/@harrisonkuria254';

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const rss2jsonUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(mediumRssUrl)}`;
        const response = await fetch(rss2jsonUrl);
        const data = await response.json();

        if (data.status === 'ok' && Array.isArray(data.items)) {
          const formattedArticles: BlogPost[] = data.items.slice(0, 6).map((item: any) => {
            const thumbnailMatch = item.content?.match(/<img[^>]+src="([^"]+)"/);
            const thumbnail = thumbnailMatch ? thumbnailMatch[1] : '';

            const plainText = item.content
              ? item.content.replace(/<[^>]*>/g, '').trim()
              : item.description?.replace(/<[^>]*>/g, '').trim() || '';

            const description =
              plainText.length > 150
                ? `${plainText.substring(0, 150)}...`
                : plainText || 'Read the full technical write-up on Medium.';

            return {
              title: item.title,
              link: item.link,
              thumbnail,
              description,
              date: new Date(item.pubDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              }),
            };
          });
          setArticles(formattedArticles);
        }
      } catch (error) {
        console.error('Error fetching Medium articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  return (
    <section className="py-28 bg-white relative overflow-hidden min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-purple-700 font-bold text-sm tracking-wide mb-2">
              Technical Writing
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tight">
              Engineering Notes &amp; Articles.
            </h1>
          </div>
          <p className="max-w-md text-slate-600 text-base leading-relaxed">
            Deep dives on Flutter, native Kotlin architecture, offline-first mobile sync, and concurrent Go backend systems.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="rounded-3xl border border-slate-200/80 overflow-hidden bg-white animate-pulse"
              >
                <div className="h-44 bg-slate-100" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 bg-slate-100 rounded" />
                  <div className="h-5 w-4/5 bg-slate-100 rounded" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-4 w-2/3 bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {articles.map((article, idx) => {
              const showFallback = !article.thumbnail || failedImages[idx];
              return (
                <a
                  key={article.link || idx}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/8 transition-all duration-200 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-[#FAF9FF] border-b border-slate-100">
                    {showFallback ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-purple-50 via-white to-slate-50">
                        <BookOpen className="w-8 h-8 text-purple-600 mb-2" />
                        <span className="text-xs font-semibold text-slate-500 line-clamp-2">
                          {article.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [idx]: true }))
                        }
                      />
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-slate-500 text-xs mb-2 font-semibold tabular-nums">
                        {article.date} · Medium
                      </p>
                      <h2 className="text-lg font-bold text-slate-950 mb-2.5 group-hover:text-purple-700 transition-colors line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                        {article.description}
                      </p>
                    </div>
                    <div className="flex items-center text-purple-700 text-sm font-semibold pt-3 border-t border-slate-100">
                      <span>Read Article</span>
                      <ExternalLink className="ml-1.5 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl p-10 md:p-14 border border-slate-200/80 text-center bg-[#FAF9FF]">
            <BookOpen className="w-10 h-10 text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-black text-slate-950 mb-2">
              Read Technical Articles on Medium
            </h2>
            <p className="text-slate-600 mb-7 max-w-md mx-auto text-sm sm:text-base">
              Explore write-ups on Flutter, native Kotlin SDKs, offline-first architectures, and Go backend engineering directly on Medium.
            </p>
            <a
              href={mediumProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors text-sm gap-2"
            >
              <span>Visit @harrisonkuria254 on Medium</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {articles.length > 0 && (
          <div className="text-center pt-6">
            <a
              href={mediumProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-purple-700 hover:text-purple-800 font-semibold transition-colors text-sm gap-1.5"
            >
              <span>View All Articles on Medium (@harrisonkuria254)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
