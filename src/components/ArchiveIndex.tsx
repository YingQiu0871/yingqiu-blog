import type { Locale } from '@/lib/i18n/config';
import { formatPostDate, getAllTags, getArchiveGroups, postPath } from '@/lib/blog';
import { categoryName, getCategory } from '@/lib/categories';
import ArchiveBrowser from '@/components/ArchiveBrowser';

export default function ArchiveIndex({ lang }: { lang: Locale }) {
  const groups = getArchiveGroups(lang).map(({ year, posts }) => ({
    year,
    posts: posts.map((post) => {
      const category = getCategory(post.category);
      return {
        slug: post.slug,
        title: post.title,
        href: postPath(lang, post.slug),
        dateLabel: formatPostDate(post.date, lang),
        categoryLabel: category ? categoryName(category, lang) : '',
        tags: post.tags,
      };
    }),
  }));
  const tags = getAllTags(lang);

  return (
    <>
      <header className="blog-heading">
        <p className="eyebrow">{lang === 'zh' ? '归档' : 'Archive'}</p>
        <h1>{lang === 'zh' ? '所有文章' : 'Everything so far'}</h1>
        <p>
          {lang === 'zh'
            ? '按年份排列的全部文章。可用标题或标签筛选。'
            : 'Every post by year. Filter by title or tag.'}
        </p>
      </header>
      <ArchiveBrowser lang={lang} groups={groups} tags={tags} />
    </>
  );
}
