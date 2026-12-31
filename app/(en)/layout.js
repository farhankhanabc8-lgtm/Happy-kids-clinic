import { fonts } from '@/lib/fonts';
import { t } from '@/lib/content';
import Shell from '@/components/Shell';
import '@/app/globals.css';

export const metadata = {
  title: { default: t.en.siteTitle, template: `%s | ${t.en.name}` },
  description: t.en.siteDescription,
  icons: { icon: '/logo.jpg' },
};

export default function Layout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fonts}>
      <body><Shell lang="en">{children}</Shell></body>
    </html>
  );
}
