import type { Metadata } from 'next';
import { Geist, Kaushan_Script, Libre_Baskerville } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
  weight: ['400', '700'],
});

const kaushanScript = Kaushan_Script({
  subsets: ['latin'],
  variable: '--font-kaushan-script',
  weight: '400',
});

export const metadata: Metadata = {
  title: 'Christmas Lists',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      className={`${geistSans.variable} ${libreBaskerville.variable} ${kaushanScript.variable} h-full antialiased`}
      lang="en"
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
