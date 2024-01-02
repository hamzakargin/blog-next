import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: { default: 'Journal', template: '%s | Journal' },
  description: 'Notes on rebuilding small projects.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/">Journal</Link>
        </header>
        {children}
      </body>
    </html>
  );
}
