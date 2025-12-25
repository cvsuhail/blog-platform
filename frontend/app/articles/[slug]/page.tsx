/**
 * Article Detail Page
 * 
 * WHY: Dynamic route with server-side rendering for optimal SEO.
 * Content is fetched on the server, ensuring search engines can index it.
 */

import { apiClient } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  
  let article;
  try {
    article = await apiClient.getArticle(slug);
  } catch (error) {
    notFound();
  }

  const publishedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="mb-8">
        {article.category && (
          <Link
            href={`/categories/${article.category.slug}`}
            className="mb-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            {article.category.name}
          </Link>
        )}
        
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
          {article.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span>By {article.author.username}</span>
          {publishedDate && <span>• {publishedDate}</span>}
          <span>• {article.view_count} views</span>
        </div>
      </header>

      {/* Featured Image */}
      {article.featured_image && (
        <div className="relative mb-8 h-96 w-full overflow-hidden rounded-lg">
          <Image
            src={article.featured_image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Excerpt */}
      {article.excerpt && (
        <p className="mb-8 text-xl text-gray-700 italic">
          {article.excerpt}
        </p>
      )}

      {/* Content */}
      <div
        className="prose prose-lg max-w-none mb-8"
        dangerouslySetInnerHTML={{ __html: article.content || '' }}
      />

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="mb-8 border-t border-gray-200 pt-8">
          <h3 className="mb-4 text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.slug}`}
                className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-200"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between border-t border-gray-200 pt-8">
        <Link
          href="/articles"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Articles
        </Link>
      </div>
    </article>
  );
}

