import { Vaccines } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.en.vaccines.title };

export default function Page() {
  return <Vaccines lang="en" />;
}
