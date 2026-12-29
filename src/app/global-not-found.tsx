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
        <main className="not-found" style={{ maxWidth: 760, margin: '0 auto', padding: '64px 20px' }}>
          <p
            className="code"
            style={{ margin: '0 0 16px', color: 'var(--pink-deep)', fontSize: 72, fontWeight: 760, letterSpacing: '-0.06em', lineHeight: 0.9 }}
          >
            404
          </p>
          <h1 style={{ margin: '0 0 12px', fontSize: 32, lineHeight: 1.2 }}>页面不存在</h1>
          <p lang="en" style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 600 }}>
            Page not found
          </p>
          <p style={{ color: 'var(--ink-soft)', marginBottom: 28 }}>
            你访问的页面不存在或已经移动。
            <br />
            <span lang="en">The page you are looking for does not exist or has moved.</span>
          </p>
          <nav aria-label="返回导航 · Back navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchors are correct for the global 404 page */}
            <a className="button" href="/">
              ← 回到博客首页
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchor to the English home is correct for the global 404 page */}
            <a className="text-link" href="/en/" lang="en" style={{ alignSelf: 'center', fontWeight: 700 }}>
              ← Back to the English blog
            </a>
          </nav>
        </main>
      </body>
    </html>
  );
}
