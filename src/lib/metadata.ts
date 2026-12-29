import type { Metadata } from 'next';
import { CATEGORIES } from '@/lib/categories';
import { COLUMNS } from '@/lib/columns';

// Canonical blog URL: override at build time with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blog.yingqiu.me';

export const MAIN_SITE_URL = 'https://yingqiu.me';

const siteName = 'Qiushui Youxin';

const SITE_TITLES = { zh: '秋水有信', en: 'Qiushui Youxin' } as const;

export const FEED_PATH = '/feed.xml';

type Lang = 'en' | 'zh';

export type LanguagePaths = { zh?: string; en?: string };

const withTrailingSlash = (pathname: string) => {
  let path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (!path.endsWith('/')) path += '/';
  return path;
};

/**
 * Maps a page path to its Chinese and English counterparts.
 * Tag pages are language-specific, so only the current language is returned;
 * callers that know the tag exists in both languages can pass an override.
 */
export function languagePaths(lang: Lang, pathname: string): LanguagePaths {
  const path = withTrailingSlash(pathname);
  const isEnglish = path === '/en/' || path.startsWith('/en/');
  const rest = isEnglish ? withTrailingSlash(path.slice('/en'.length)) : path;

  if (rest === '/') return { zh: '/', en: '/en/' };
  if (rest === '/archive/') return { zh: '/archive/', en: '/en/archive/' };

  const post = rest.match(/^\/posts\/([^/]+)\/$/);
  if (post) return { zh: `/posts/${post[1]}/`, en: `/en/posts/${post[1]}/` };

  if (rest.startsWith('/tags/')) return lang === 'zh' ? { zh: path } : { en: path };

  const segments = rest.split('/').filter(Boolean);
  const [categorySlug, columnSlug, stageId] = segments;
  const category = CATEGORIES.find((item) => (lang === 'zh' ? item.zh.slug : item.en.slug) === categorySlug);
  if (category && segments.length === 1) {
    return { zh: `/${category.zh.slug}/`, en: `/en/${category.en.slug}/` };
  }
  if (category && columnSlug) {
    const column = COLUMNS.find(
      (item) =>
        item.category === category.id && (lang === 'zh' ? item.zh.slug : item.en.slug) === columnSlug,
    );
    if (column && segments.length === 2) {
      return {
        zh: `/${category.zh.slug}/${column.zh.slug}/`,
        en: `/en/${category.en.slug}/${column.en.slug}/`,
      };
    }
    if (column && stageId && segments.length === 3 && column.stages.some((stage) => stage.id === stageId)) {
      return {
        zh: `/${category.zh.slug}/${column.zh.slug}/${stageId}/`,
        en: `/en/${category.en.slug}/${column.en.slug}/${stageId}/`,
      };
    }
  }

  return lang === 'zh' ? { zh: path } : { en: path };
}

/** Absolute hreflang map (`zh`, `en`, `x-default`) for Next.js `alternates.languages`. */
export function hreflangLanguages(paths: LanguagePaths): Record<string, string> {
  const languages: Record<string, string> = {};
  if (paths.zh) languages.zh = `${SITE_URL}${paths.zh}`;
  if (paths.en) languages.en = `${SITE_URL}${paths.en}`;
  const fallback = paths.zh ?? paths.en;
  if (fallback) languages['x-default'] = `${SITE_URL}${fallback}`;
  return languages;
}

export type PageMetadataOptions = {
  /** Marks the language homepages, which use the bare site title. */
  home?: boolean;
  /** Present for blog posts: switches Open Graph to `article` and adds dates. */
  article?: { publishedTime: string; modifiedTime?: string };
  /** Overrides the automatically derived language counterparts. */
  languages?: LanguagePaths;
};

export function createPageMetadata(
  lang: Lang,
  pathname: string,
  copy: {
    en: { title: string; description: string };
    zh: { title: string; description: string };
  },
  options: PageMetadataOptions = {},
): Metadata {
  const localized = copy[lang];
  const url = `${SITE_URL}${pathname}`;
  const isHome = options.home ?? (pathname === '/' || pathname === '/en/');
  const siteTitle = SITE_TITLES[lang];
  const fullTitle = isHome ? siteTitle : `${localized.title} | ${siteTitle}`;
  const languages = hreflangLanguages(options.languages ?? languagePaths(lang, pathname));

  return {
    // Inner pages pass a plain string so the layout template appends the site name.
    title: isHome ? { absolute: siteTitle } : localized.title,
    description: localized.description,
    alternates: {
      canonical: url,
      languages,
      types: {
        'application/rss+xml': `${SITE_URL}${FEED_PATH}`,
      },
    },
    openGraph: options.article
      ? {
          type: 'article',
          url,
          title: fullTitle,
          description: localized.description,
          siteName,
          locale: lang === 'zh' ? 'zh_CN' : 'en_GB',
          publishedTime: options.article.publishedTime,
          ...(options.article.modifiedTime ? { modifiedTime: options.article.modifiedTime } : {}),
          images: [
            {
              url: `${SITE_URL}/og.png`,
              width: 1733,
              height: 909,
              alt: 'Qiushui Youxin — notes, letters and fragments by Yingqiu',
            },
          ],
        }
      : {
          type: 'website',
          url,
          title: fullTitle,
          description: localized.description,
          siteName,
          locale: lang === 'zh' ? 'zh_CN' : 'en_GB',
          images: [
            {
              url: `${SITE_URL}/og.png`,
              width: 1733,
              height: 909,
              alt: 'Qiushui Youxin — notes, letters and fragments by Yingqiu',
            },
          ],
        },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: localized.description,
      images: [`${SITE_URL}/og.png`],
    },
  };
}
