import type {ReactNode} from 'react';
import {getFontClassForLocale} from '@/lib/fonts';
import '../globals.css';

export default function DefaultRootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" dir="ltr" className={getFontClassForLocale('en')}>
      <body className="bg-[#0C0C0C] text-[#D7E2EA] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
