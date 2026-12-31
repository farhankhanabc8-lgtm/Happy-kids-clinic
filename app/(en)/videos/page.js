import { Videos } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.en.videos.title };

export default function Page() {
  return <Videos lang="en" />;
}
