import { Fira_Sans, Montserrat } from 'next/font/google';

/** Montserrat, self-hosted by next/font at build time. Only the two weights
 * the page uses: 400 (body) and 600 (headings, labels, buttons). */
export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  display: 'swap',
  variable: '--font-se-montserrat',
});

/** Fira Sans for headings, as on Summit's landing pages (Mitch via Sergei, Dec 12 2026);
 * Montserrat stays for body and accent text. */
export const fira = Fira_Sans({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-se-fira',
});
