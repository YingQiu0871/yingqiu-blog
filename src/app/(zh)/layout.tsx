import type { Metadata, Viewport } from 'next';
import '../globals.css';
import RootDocument from '@/components/RootDocument';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f3ee' },
    { media: '(prefers-color-scheme: dark)', color: '#1c1b19' },
  ],
};

export const metadata: Metadata = {
  title: {
    default: '秋水有信',
    template: '%s | 秋水有信',
  },
  description: '来自 Yingqiu 的笔记、信笺与片段：生活、旧文、音乐、阅读，以及求索的长路。',
};

export default function ChineseLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="zh">{children}</RootDocument>;
}
