import { Services } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.en.services.title };

export default function Page() {
  return <Services lang="en" />;
}
