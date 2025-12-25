/**
 * Home Page
 * 
 * WHY: Server component for better SEO and performance.
 * Fetches data on the server, reducing client-side JavaScript.
 */

import { apiClient } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';

export default async function Home() {
  // Fetch featured and recent articles in parallel
  const [featuredArticles, recentArticles] = await Promise.all([
    apiClient.getFeaturedArticles().catch(() => []),
    apiClient.getRecentArticles().catch(() => []),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 text-center">
        <h1 className="mb-4 text-5xl font-bold text-gray-900">
          Welcome to Our Blog
        </h1>
        <p className="text-xl text-gray-600">
          Discover amazing content and insights
        </p>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">Featured Articles</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Recent Articles */}
      {recentArticles.length > 0 && (
        <section>
          <h2 className="mb-8 text-3xl font-bold text-gray-900">Recent Articles</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {featuredArticles.length === 0 && recentArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600">No articles available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
