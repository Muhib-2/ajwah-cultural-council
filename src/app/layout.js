import { Cairo } from 'next/font/google';
import '../../styles/globals.css';

const cairo = Cairo({ subsets: ['arabic', 'latin'] });

// Root layout — the ONLY place <html> and <body> can live in App Router.
// lang/dir are set as defaults here; the per-locale layout can override
// them via Next.js metadata or document-level effects if needed.
// The locale-specific <html> attributes are handled via the x-next-intl-locale
// header read by each nested layout when needed.
export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${cairo.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
