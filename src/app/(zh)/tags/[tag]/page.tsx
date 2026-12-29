import type { Metadata } from 'next';
import { getAllTags } from '@/lib/blog';
import { decodeTagParam, tagPath } from '@/lib/categories';
import { createPageMetadata } from '@/lib/metadata';
import TagIndex from '@/components/TagIndex';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags('zh').map(({ tag }) => ({ tag }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const tag = decodeTagParam((await params).tag);
  const copy = {
    en: { title: `#${tag}`, description: `Posts tagged ${tag} — notes, letters and fragments by Yingqiu.` },
    zh: { title: `#${tag}`, description: `标签 ${tag} 下的文章 — 来自 Yingqiu 的笔记与信笺。` },
  };
  const shared = getAllTags('en').some((item) => item.tag === tag);
  return createPageMetadata('zh', tagPath('zh', tag), copy, {
    languages: {
      zh: tagPath('zh', tag),
      ...(shared ? { en: tagPath('en', tag) } : {}),
    },
  });
}

export default async function ChineseTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const tag = decodeTagParam((await params).tag);
  return <TagIndex lang="zh" tag={tag} />;
}
