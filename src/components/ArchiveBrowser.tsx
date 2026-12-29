'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Locale } from '@/lib/i18n/config';
import { tagPath } from '@/lib/categories';

export type ArchiveEntry = {
  slug: string;
  title: string;
  href: string;
  dateLabel: string;
  categoryLabel: string;
  tags: string[];
};

export default function ArchiveBrowser({
  lang,
  groups,
  tags,
}: {
  lang: Locale;
  groups: Array<{ year: string; posts: ArchiveEntry[] }>;
  tags: Array<{ tag: string; count: number }>;
}) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!needle) return groups;
    return groups
      .map((group) => ({
        year: group.year,
        posts: group.posts.filter((post) => {
          const haystack = `${post.title} ${post.tags.join(' ')} ${post.categoryLabel}`.toLowerCase();
          return haystack.includes(needle);
        }),
      }))
      .filter((group) => group.posts.length > 0);
  }, [groups, needle]);

  const visibleTags = needle
    ? tags.filter(({ tag }) => tag.toLowerCase().includes(needle))
    : tags.slice(0, 36);

  return (
    <>
      <label className="archive-search">
        <span>{lang === 'zh' ? '筛选标题或标签' : 'Filter by title or tag'}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={lang === 'zh' ? '例如：估值、旧笺' : 'e.g. valuation, letters'}
        />
      </label>

      {filtered.length === 0 ? (
        <div className="content-card empty-state">
          <p>{lang === 'zh' ? '没有匹配的文章。' : 'No posts match that filter.'}</p>
        </div>
      ) : (
        filtered.map(({ year, posts }) => (
          <section className="archive-year" key={year}>
            <h2>{year}</h2>
            <ol className="archive-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={post.href}>
                    <span className="archive-list-title">{post.title}</span>
                    <span className="archive-list-meta">
                      {post.dateLabel}
                      {post.categoryLabel ? ` · ${post.categoryLabel}` : ''}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))
      )}

      {visibleTags.length > 0 && (
        <section className="archive-tags">
          <h2>{lang === 'zh' ? '标签' : 'Tags'}</h2>
          <div className="tag-cloud">
            {visibleTags.map(({ tag, count }) => (
              <Link className="tag" key={tag} href={tagPath(lang, tag)}>
                {tag}
                <span className="tag-count">{count}</span>
              </Link>
            ))}
          </div>
          {!needle && tags.length > visibleTags.length && (
            <p className="archive-tags-more">
              {lang === 'zh'
                ? `还有 ${tags.length - visibleTags.length} 个较少使用的标签，可用上方筛选查找。`
                : `${tags.length - visibleTags.length} quieter tags remain; use the filter above to find them.`}
            </p>
          )}
        </section>
      )}
    </>
  );
}
