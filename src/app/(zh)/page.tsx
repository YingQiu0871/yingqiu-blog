import { getCategoryCounts, getPosts } from '@/lib/blog';
import { categoryName, categoryPath } from '@/lib/categories';
import { createPageMetadata } from '@/lib/metadata';
import PostCard from '@/components/PostCard';

export function generateMetadata() {
  return createPageMetadata('zh', '/', {
    en: {
      title: 'Home',
      description:
        'Notes, letters and fragments by Yingqiu — on life, old writings, music, reading, and the long road of learning.',
    },
    zh: {
      title: '首页',
      description: '来自 Yingqiu 的笔记、信笺与片段：生活、旧文、音乐、阅读，以及求索的长路。',
    },
  });
}

const SLOGAN = '人面不知何处去，桃花依旧笑春风';

export default function ChineseIndexPage() {
  const allPosts = getPosts('zh');
  const posts = allPosts.slice(0, 8);
  const tagCount = new Set(allPosts.flatMap((post) => post.tags)).size;
  const counts = getCategoryCounts('zh');

  return (
    <>
      <section className="hero">
        <div className="hero-avatar">
          <img src="/images/avatar.jpg" alt="" width={460} height={460} />
        </div>
        <div className="hero-copy">
          <h1>秋水有信</h1>
          <p className="site-tagline">Notes, letters and fragments by Yingqiu.</p>
          <p className="slogan">{SLOGAN}</p>
          <p className="hero-stats">
            {allPosts.length} 篇文章 · {tagCount} 个标签 · <a href="/feed.xml">RSS</a>
          </p>
        </div>
      </section>

      <header className="blog-heading">
        <h2>五个栏目</h2>
        <p>
          浮光是现在的我，旧笺是过去的我，流声是我喜欢的，求索是我追寻的，
          笔谈是我自己写下的长文与整理稿。
        </p>
      </header>
      <div className="category-grid">
        {counts.map(({ category, count }) => (
          <a className="category-card" key={category.id} href={categoryPath('zh', category.id)}>
            <span className="category-card-name">{categoryName(category, 'zh')}</span>
            <span className="category-card-line">{category.zh.homeLine}</span>
            <span className="category-card-count">{count} 篇</span>
          </a>
        ))}
      </div>

      <header className="blog-heading">
        <h2>最近书写</h2>
        <p>关于生活、旧时光、声音与阅读的零星记录。写得不多，值得留下的才落笔。</p>
      </header>
      <div className="stack-list">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} lang="zh" showCategory />
        ))}
      </div>
    </>
  );
}
