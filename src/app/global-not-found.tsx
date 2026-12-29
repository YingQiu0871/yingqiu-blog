import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="zh">
      <body>
        <main className="blog-main not-found">
          <p className="code">404</p>
          <h1>页面不存在</h1>
          <p>The page you are looking for does not exist.</p>
          <p className="not-found-links">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchors are correct for the global 404 page */}
            <a className="text-link" href="/">
              回到中文首页
            </a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain anchors are correct for the global 404 page */}
            <a className="text-link" href="/en/">
              English home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
