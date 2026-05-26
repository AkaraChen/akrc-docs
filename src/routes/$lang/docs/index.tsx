import { createFileRoute, notFound, redirect } from '@tanstack/react-router';
import { i18n } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/docs/')({
  loader: ({ params }) => {
    if (!i18n.languages.includes(params.lang as (typeof i18n.languages)[number])) {
      throw notFound();
    }

    throw redirect({ href: `/${params.lang}/docs/luna` });
  },
});
