/**
 * The five stable first-class categories of the blog.
 *
 * These are long-lived structural sections — do not grow this list as new
 * posts appear; topics belong to `tags` instead. URLs are also stable:
 *
 *   zh: /fuguang/ /jiujian/ /liusheng/ /qiushu/ /bitan/
 *   en: /en/moments/ /en/old-letters/ /en/music/ /en/quest/ /en/essays/
 *
 * Category contents:
 *   浮光 = everyday notes and short trips · 旧笺 = earlier writings
 *   流声 = playlists and music notes · 求索 = course notes, exams, and research
 *   笔谈 = long-form articles, reading notes, and topic summaries
 *
 * 笔谈 (bitan) replaced the earlier 拾句 (shiju, quotes) section in November
 * 2026. No post had been filed under shiju, so the id and both slugs changed.
 */

export const CATEGORY_IDS = ['fuguang', 'jiujian', 'liusheng', 'qiushu', 'bitan'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export type CategoryLocaleCopy = {
  /** Display name used in nav, chips and headings. */
  name: string;
  /** URL slug for this language. */
  slug: string;
  /** One short sentence shown at the top of the category page. */
  description: string;
  /** One short line shown on the homepage section card. */
  homeLine: string;
};

export type Category = {
  id: CategoryId;
  /** Subtle accent colour for dots and chips (theme-adjacent, kept quiet). */
  accent: string;
  zh: CategoryLocaleCopy;
  en: CategoryLocaleCopy;
};

export const CATEGORIES: Category[] = [
  {
    id: 'fuguang',
    accent: '#ed6ea0',
    zh: {
      name: '浮光',
      slug: 'fuguang',
      description: '平时随手记下来的日常、出行和见闻。',
      homeLine: '日常随笔与见闻',
    },
    en: {
      name: 'Moments',
      slug: 'moments',
      description: 'Casual notes on daily life, trips, and things seen along the way.',
      homeLine: 'Everyday notes and short trips',
    },
  },
  {
    id: 'jiujian',
    accent: '#d9a066',
    zh: {
      name: '旧笺',
      slug: 'jiujian',
      description: '早年写下的旧文章，保留原样按年份收在这里。',
      homeLine: '早年旧稿，按年份归档',
    },
    en: {
      name: 'Old Letters',
      slug: 'old-letters',
      description: 'Pieces written during school years, kept as they were and filed by year.',
      homeLine: 'Earlier writings, filed by year',
    },
  },
  {
    id: 'liusheng',
    accent: '#5fb2e8',
    zh: {
      name: '流声',
      slug: 'liusheng',
      description: '常听的歌单和零散的音乐记录。',
      homeLine: '常听的歌单与音乐',
    },
    en: {
      name: 'Music',
      slug: 'music',
      description: 'Playlists I listen to often, along with occasional music notes.',
      homeLine: 'Playlists and music notes',
    },
  },
  {
    id: 'qiushu',
    accent: '#4a7fd4',
    zh: {
      name: '求索',
      slug: 'qiushu',
      description: '求学、课程笔记、考试准备和实验相关的记录。',
      homeLine: '课程笔记、考试与科研',
    },
    en: {
      name: 'Quest',
      slug: 'quest',
      description: 'Notes from coursework, exam prep, and lab research.',
      homeLine: 'Course notes, exams, and research',
    },
  },
  {
    id: 'bitan',
    accent: '#9b7fd4',
    zh: {
      name: '笔谈',
      slug: 'bitan',
      description: '长文、读书笔记和各类专题整理。',
      homeLine: '长文、读书笔记与专题整理',
    },
    en: {
      name: 'Essays',
      slug: 'essays',
      description: 'Long-form articles, reading notes, and topic summaries.',
      homeLine: 'Long-form notes and reading summaries',
    },
  },
];

export function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && (CATEGORY_IDS as readonly string[]).includes(value);
}

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((category) => category.id === id);
}

export function getCategoryBySlug(lang: string, slug: string): Category | undefined {
  return CATEGORIES.find((category) => (lang === 'zh' ? category.zh.slug : category.en.slug) === slug);
}

export function categoryName(category: Category, lang: string): string {
  return lang === 'zh' ? category.zh.name : category.en.name;
}

/** Stable public path of a category, e.g. `/fuguang/` or `/en/moments/`. */
export function categoryPath(lang: string, categoryId: string): string {
  const category = getCategory(categoryId);
  if (!category) return lang === 'zh' ? '/' : '/en/';
  const slug = lang === 'zh' ? category.zh.slug : category.en.slug;
  return lang === 'zh' ? `/${slug}/` : `/en/${slug}/`;
}

export function archivePath(lang: string): string {
  return lang === 'zh' ? '/archive/' : '/en/archive/';
}

export function tagPath(lang: string, tag: string): string {
  const encoded = encodeURIComponent(tag);
  return lang === 'zh' ? `/tags/${encoded}/` : `/en/tags/${encoded}/`;
}

/** Static hosts may hand the tag segment back still percent-encoded. */
export function decodeTagParam(raw: string): string {
  if (!/%[0-9A-Fa-f]{2}/.test(raw)) return raw;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}
