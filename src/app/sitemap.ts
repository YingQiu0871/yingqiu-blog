import type { MetadataRoute } from 'next';
import { getAllPosts, getAllTags, getPosts, postPath, type BlogPost } from '@/lib/blog';
import { CATEGORIES, archivePath, categoryPath, tagPath } from '@/lib/categories';
import { COLUMNS, columnPath, stagePath } from '@/lib/columns';
import { SITE_URL, hreflangLanguages, type LanguagePaths } from '@/lib/metadata';

export const dynamic = 'force-static';

type Lang = 'en' | 'zh';

const LANGS: readonly Lang[] = ['en', 'zh'];

/** Latest publication or update date among the given posts (ISO `YYYY-MM-DD`). */
function latestDate(posts: BlogPost[]): string | undefined {
  let latest: string | undefined;
  for (const post of posts) {
    for (const value of [post.date, post.updated]) {
      if (value && (!latest || value > latest)) latest = value;
    }
  }
  return latest;
}

const alternatesFor = (paths: LanguagePaths) => ({ languages: hreflangLanguages(paths) });

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestByLang = Object.fromEntries(LANGS.map((lang) => [lang, latestDate(getPosts(lang))])) as Record<
    Lang,
    string | undefined
  >;

  const postEntries = posts.map((post) => {
    const counterpart = posts.find((p) => p.slug === post.slug && p.lang !== post.lang);
    return {
      url: `${SITE_URL}${postPath(post.lang, post.slug)}`,
      lastModified: post.updated ?? post.date,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: alternatesFor(
        counterpart
          ? { en: postPath('en', post.slug), zh: postPath('zh', post.slug) }
          : { [post.lang]: postPath(post.lang, post.slug) },
      ),
    };
  });

  const categoryEntries = CATEGORIES.flatMap((category) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${categoryPath(lang, category.id)}`,
      lastModified: latestDate(getPosts(lang, { category: category.id })) ?? latestByLang[lang],
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      alternates: alternatesFor({
        zh: categoryPath('zh', category.id),
        en: categoryPath('en', category.id),
      }),
    })),
  );

  const columnEntries = COLUMNS.flatMap((column) =>
    LANGS.flatMap((lang) => {
      const columnPosts = getPosts(lang).filter((post) => post.column === column.id);
      const paths = [
        { path: columnPath(lang, column.id), posts: columnPosts, pair: { zh: columnPath('zh', column.id), en: columnPath('en', column.id) } },
        ...column.stages.map((stage) => ({
          path: stagePath(lang, column.id, stage.id),
          posts: columnPosts.filter((post) => post.stage === stage.id),
          pair: { zh: stagePath('zh', column.id, stage.id), en: stagePath('en', column.id, stage.id) },
        })),
      ];
      return paths.map(({ path, posts: scoped, pair }) => ({
        url: `${SITE_URL}${path}`,
        lastModified: latestDate(scoped) ?? latestDate(columnPosts) ?? latestByLang[lang],
        changeFrequency: 'weekly' as const,
        priority: 0.7,
        alternates: alternatesFor(pair),
      }));
    }),
  );

  const tagEntries = LANGS.flatMap((lang) => {
    const other: Lang = lang === 'zh' ? 'en' : 'zh';
    const otherTags = new Set(getAllTags(other).map(({ tag }) => tag));
    return getAllTags(lang).map(({ tag }) => ({
      url: `${SITE_URL}${tagPath(lang, tag)}`,
      lastModified: latestDate(getPosts(lang, { tag })) ?? latestByLang[lang],
      changeFrequency: 'monthly' as const,
      priority: 0.4,
      alternates: alternatesFor({
        [lang]: tagPath(lang, tag),
        ...(otherTags.has(tag) ? { [other]: tagPath(other, tag) } : {}),
      }),
    }));
  });

  const archiveEntries = LANGS.map((lang) => ({
    url: `${SITE_URL}${archivePath(lang)}`,
    lastModified: latestByLang[lang],
    changeFrequency: 'monthly' as const,
    priority: 0.5,
    alternates: alternatesFor({ zh: archivePath('zh'), en: archivePath('en') }),
  }));

  const homeAlternates = alternatesFor({ zh: '/', en: '/en/' });

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: latestByLang.zh,
      changeFrequency: 'weekly' as const,
      priority: 1,
      alternates: homeAlternates,
    },
    {
      url: `${SITE_URL}/en/`,
      lastModified: latestByLang.en,
      changeFrequency: 'weekly' as const,
      priority: 1,
      alternates: homeAlternates,
    },
    ...categoryEntries,
    ...columnEntries,
    ...archiveEntries,
    ...tagEntries,
    ...postEntries,
  ];
}
