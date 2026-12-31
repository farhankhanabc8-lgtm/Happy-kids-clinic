import { Contact } from '@/components/pages';
import { t } from '@/lib/content';

export const metadata = { title: t.en.contact.title };

export default function Page() {
  return <Contact lang="en" />;
}
