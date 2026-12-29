import BlogFrame from '@/components/BlogFrame';
import ThemeScript from '@/components/ThemeScript';
import type { Locale } from '@/lib/i18n/config';

export default function RootDocument({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/style.css"
        />
      </head>
      <body>
        <BlogFrame lang={lang}>{children}</BlogFrame>
      </body>
    </html>
  );
}
