/**
 * Articles List Page
 * 
 * WHY: Server-side rendering for better SEO and initial load performance.
 */

import { apiClient } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';

export default async function ArticlesPage() {
  const articlesData = await apiClient.getArticles().catch(() => ({
    results: [],
    count: 0,
    next: null,
    previous: null,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">All Articles</h1>
        <p className="text-gray-600">
          {articlesData.count} {articlesData.count === 1 ? 'article' : 'articles'} found
        </p>
      </div>

      {articlesData.results.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articlesData.results.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">No articles found.</p>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Return to home
          </Link>
        </div>
      )}
    </div>
  );
}

