import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { getPostsByTag } from '@/lib/blog';
import { archivePath } from '@/lib/categories';
import PostCard from '@/components/PostCard';

export default function TagIndex({ lang, tag }: { lang: Locale; tag: string }) {
  const posts = getPostsByTag(lang, tag);

  return (
    <>
      <header className="blog-heading">
        <p className="eyebrow">{lang === 'zh' ? '标签' : 'Tag'}</p>
        <h1>#{tag}</h1>
        <p>
          {lang === 'zh'
            ? `共 ${posts.length} 篇`
            : `${posts.length} ${posts.length === 1 ? 'entry' : 'entries'}`}
        </p>
      </header>

      {posts.length > 0 ? (
        <div className="stack-list">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} showCategory />
          ))}
        </div>
      ) : (
        <div className="content-card empty-state">
          <p>
            {lang === 'zh'
              ? '这个标签下还没有文章。可以回到归档，按年份或标签再找。'
              : 'Nothing is filed under this tag yet. The archive lists every post by year and tag.'}
          </p>
          <p>
            <Link className="text-link" href={archivePath(lang)}>
              {lang === 'zh' ? '打开归档' : 'Open the archive'}
            </Link>
          </p>
        </div>
      )}
    </>
  );
}
