import type { Metadata } from 'next';
import { Great_Vibes, Poppins } from 'next/font/google';
import MusicPlayerButton from '@/components/MusicPlayerButton';
import TopOrnament from '@/components/TopOrnament';
import './globals.css';

const headingFont = Great_Vibes({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: '400'
});

const bodyFont = Poppins({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'Valentine Timeline Website',
  description: 'A romantic interactive story journey.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <TopOrnament />
        {children}
        <MusicPlayerButton />
      </body>
    </html>
  );
}
