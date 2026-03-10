import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';
import { Providers } from '@/providers/providers';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });
const lato = Lato({ subsets: ['latin'], weight: ['300', '400', '700', '900'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Shore Diner',
  description: 'Shore Diner Restaurant',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${lato.variable} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
