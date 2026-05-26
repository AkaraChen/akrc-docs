import { createFileRoute, Link, useParams } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions } from '@/lib/layout.shared';
import { appName } from '@/lib/shared';
import { defaultLanguage } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/')({
  component: Home,
});

function Home() {
  const { lang } = useParams({ from: '/$lang/', strict: false });
  const activeLang = lang ?? defaultLanguage;

  return (
    <HomeLayout {...baseOptions()}>
      <div className="flex flex-col items-center justify-center text-center flex-1">
        <h1 className="font-medium text-xl mb-4">{appName}</h1>
        <Link
          to="/$lang/docs/$"
          params={{ _splat: '', lang: activeLang }}
          className="px-3 py-2 rounded-lg bg-fd-primary text-fd-primary-foreground font-medium text-sm mx-auto"
        >
          Open Docs
        </Link>
      </div>
    </HomeLayout>
  );
}
