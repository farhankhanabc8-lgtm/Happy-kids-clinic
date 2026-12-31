import { Videos } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.ur.videos.title };

export default function Page() {
  return <Videos lang="ur" />;
}
