import type { Metadata } from 'next';
import { DM_Sans, Syne } from 'next/font/google';
import './globals.css';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muhammad Haris | Full-Stack Developer',
  description:
    'Portfolio of Muhammad Haris — Full-Stack Developer crafting fast, accessible web experiences with Next.js, React, and TypeScript.',
  keywords: ['Muhammad Haris', 'Full-Stack Developer', 'Next.js', 'React', 'Portfolio'],
  authors: [{ name: 'Muhammad Haris' }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Muhammad Haris | Full-Stack Developer',
    description: 'Crafting fast, accessible web experiences with clean code and thoughtful design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
