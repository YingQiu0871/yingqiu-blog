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
    default: 'Qiushui Youxin',
    template: '%s | Qiushui Youxin',
  },
  description:
    'Notes, letters and fragments by Yingqiu — on life, old writings, music, reading, and the long road of learning.',
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
