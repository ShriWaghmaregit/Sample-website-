import type { Metadata } from 'next';
import { Poppins, Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aarogya Multispeciality Hospital | Trusted Care For Your Family',
  description:
    'Sample 50+ bed multispeciality hospital demo website for Maharashtra with 8 departments, 10 specialist doctors, Official Rate Card in English, Marathi & Hindi, Health Checkup Packages, Cashless Insurance, Live Token board, Gallery, Reviews, and Admin Demo.',
  openGraph: {
    title: 'Aarogya Multispeciality Hospital | Trusted Care For Your Family',
    description:
      'Complete multilingual hospital demo website featuring Registration Certificate, Rate Card, Specialist Doctors, Health Packages, Gallery, and Live Token Status.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aarogya Multispeciality Hospital | Trusted Care For Your Family',
    description:
      'Complete multilingual hospital demo website featuring Registration Certificate, Rate Card, Specialist Doctors, Health Packages, Gallery, and Live Token Status.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${notoDevanagari.variable}`}
    >
      <body className="font-sans antialiased bg-white text-slate-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
