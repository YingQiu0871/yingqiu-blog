import type { Locale } from '@/lib/i18n/config';
import type { TocItem } from '@/lib/headings';

export default function PostToc({ lang, items }: { lang: Locale; items: TocItem[] }) {
  const sectionCount = items.filter((item) => item.level === 2).length;
  if (sectionCount < 5) return null;

  return (
    <nav className="post-toc" aria-label={lang === 'zh' ? '目录' : 'Contents'}>
      <details open>
        <summary>{lang === 'zh' ? '目录' : 'Contents'}</summary>
        <ol>
          {items.map((item) => (
            <li key={item.id} data-level={item.level}>
              <a href={`#${item.id}`}>{item.text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
