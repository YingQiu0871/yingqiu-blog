import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '404 · 页面不存在 · Page not found',
  description: '页面不存在。The page you are looking for does not exist.',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="zh">
      <body>
        <main className="blog-main not-found">
          <p className="code">404</p>
          <h1>页面不存在</h1>
          <p lang="en">Page not found</p>
          <p>
            你访问的页面不存在或已经移动。
            <br />
            <span lang="en">The page you are looking for does not exist or has moved.</span>
          </p>
          <p className="not-found-links">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchors are correct for the global 404 page */}
            <a className="text-link" href="/">
              回到中文首页
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchors are correct for the global 404 page */}
            <a className="text-link" href="/en/" lang="en">
              English home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
