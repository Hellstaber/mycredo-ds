import './tokens.css';
import './mycredo.css';
import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Shell from '@/components/Shell';

export const metadata: Metadata = {
  title: { default: 'MyCredo Design System', template: '%s · MyCredo Design System' },
  description: 'Foundations, components and guidelines for the MyCredo mobile banking app.',
};

// Sets the saved theme before the first paint, so there is no flash.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('mcds-theme2')||'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+Georgian:wght@400;500;700&display=swap" />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads. */}
      <body suppressHydrationWarning><Shell>{children}</Shell></body>
    </html>
  );
}
