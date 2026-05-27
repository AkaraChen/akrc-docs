import { createFileRoute } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { HomePage } from '@/components/home';
import { baseOptions } from '@/lib/layout.shared';
import { defaultLanguage, isSupportedLanguage } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/')({
  component: Home,
});

function Home() {
  const { lang } = Route.useParams();
  const activeLang = isSupportedLanguage(lang) ? lang : defaultLanguage;

  return (
    <HomeLayout {...baseOptions()}>
      <HomePage lang={activeLang} />
    </HomeLayout>
  );
}
