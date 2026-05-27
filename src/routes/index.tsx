import { createFileRoute } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { HomePage } from '@/components/home';
import { baseOptions } from '@/lib/layout.shared';
import { defaultLanguage } from '@/lib/i18n';

export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <HomePage lang={defaultLanguage} />
    </HomeLayout>
  );
}
