import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Blog Platform",
  description: "A modern content platform built with Next.js and Django",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <footer className="border-t border-gray-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-600">
              © {new Date().getFullYear()} Blog Platform. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
