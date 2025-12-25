/**
 * Header Component
 * 
 * WHY: Reusable navigation header with responsive design.
 * Centralized navigation ensures consistency across pages.
 */

import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
          Blog Platform
        </Link>
        
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/articles"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Articles
          </Link>
          <Link
            href="/categories"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            Categories
          </Link>
        </div>
      </nav>
    </header>
  );
}

