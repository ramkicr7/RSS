import './globals.css';
import './visual-upgrades.css';
import './krishna-blue.css';
import './dairy-journey.css';
import './dairy-shop.css';
import './about-story.css';
import './rss-header.css';
import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display' });
const metadataOrigin = process.env.NODE_ENV === 'development'
  ? `http://localhost:${process.env.PORT || 3000}`
  : process.env.URL;

export const metadata: Metadata = {
  metadataBase: metadataOrigin ? new URL(metadataOrigin) : undefined,
  title: 'RSS Milk & Dairy Products | Fresh Dairy in Chennai',
  description: 'RSS Milk & Dairy Products brings dairy essentials to Chennai homes and businesses, established in 2018 and backed by 25+ years of family experience.',
  keywords: ['RSS Milk and Dairy Products', 'milk and dairy products Chennai', 'cow milk Chennai', 'buffalo milk Chennai', 'paneer Chennai', 'curd Chennai', 'ghee Chennai'],
  openGraph: {
    title: 'RSS Milk & Dairy Products | Built on Tradition. Guided by Trust.',
    description: 'Fresh dairy essentials for Chennai homes and businesses, backed by family experience.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title: 'RSS Milk & Dairy Products', description: 'Bringing the goodness of tradition to every home.' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${dmSans.variable} ${playfair.variable}`}>{children}</body></html>;
}
