import { GuidesPage } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.en.guides.title };

export default function Page() {
  return <GuidesPage lang="en" />;
}
