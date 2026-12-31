import { fonts } from '@/lib/fonts';
import { t } from '@/lib/content';
import Shell from '@/components/Shell';
import '@/app/globals.css';

export const metadata = {
  title: { default: t.ur.siteTitle, template: `%s | ${t.ur.name}` },
  description: t.ur.siteDescription,
  icons: { icon: '/logo.jpg' },
};

export default function Layout({ children }) {
  return (
    <html lang="ur" dir="rtl" className={fonts}>
      <body><Shell lang="ur">{children}</Shell></body>
    </html>
  );
}
