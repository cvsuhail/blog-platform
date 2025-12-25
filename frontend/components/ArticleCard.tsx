/**
 * ArticleCard Component
 * 
 * WHY: Reusable card component for displaying article previews.
 * Follows separation of concerns - presentation logic separated from data fetching.
 */

import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/lib/api';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const publishedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {article.featured_image && (
        <Link href={`/articles/${article.slug}`} className="relative h-48 w-full overflow-hidden">
          <Image
            src={article.featured_image}
            alt={article.title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      )}
      
      <div className="flex flex-1 flex-col p-6">
        {article.category && (
          <Link
            href={`/categories/${article.category.slug}`}
            className="mb-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            {article.category.name}
          </Link>
        )}
        
        <Link href={`/articles/${article.slug}`}>
          <h2 className="mb-2 text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
            {article.title}
          </h2>
        </Link>
        
        <p className="mb-4 flex-1 text-gray-600 line-clamp-3">
          {article.excerpt}
        </p>
        
        <div className="mt-auto flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <span>{article.author.username}</span>
            {publishedDate && <span>{publishedDate}</span>}
          </div>
          <span>{article.view_count} views</span>
        </div>
        
        {article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.slug}`}
                className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 hover:bg-gray-200"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

