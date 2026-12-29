import type { Metadata } from 'next';
import { getAllTags } from '@/lib/blog';
import { decodeTagParam, tagPath } from '@/lib/categories';
import { createPageMetadata } from '@/lib/metadata';
import TagIndex from '@/components/TagIndex';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags('en').map(({ tag }) => ({ tag }));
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
  const shared = getAllTags('zh').some((item) => item.tag === tag);
  return createPageMetadata('en', tagPath('en', tag), copy, {
    languages: {
      en: tagPath('en', tag),
      ...(shared ? { zh: tagPath('zh', tag) } : {}),
    },
  });
}

export default async function EnglishTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const tag = decodeTagParam((await params).tag);
  return <TagIndex lang="en" tag={tag} />;
}
