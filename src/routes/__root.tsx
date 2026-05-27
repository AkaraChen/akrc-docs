import { createRootRoute, HeadContent, Outlet, Scripts, useParams } from '@tanstack/react-router';
import appCss from '@/styles/app.css?url';
import { RootProvider } from 'fumadocs-ui/provider/tanstack';
import SearchDialog from '@/components/search';
import { appName } from '@/lib/shared';
import { docsI18n } from '@/lib/layout.shared';
import { defaultLanguage, isSupportedLanguage } from '@/lib/i18n';

if (import.meta.env.DEV) {
  void import('react-grab');
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: appName,
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  component: RootComponent,
});

function RootComponent() {
  const { lang } = useParams({ strict: false }) as { lang?: string };
  const activeLocale = isSupportedLanguage(lang) ? lang : defaultLanguage;

  return (
    <html suppressHydrationWarning lang={activeLocale === 'cn' ? 'zh-CN' : 'en'}>
      <head>
        <HeadContent />
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          search={{ SearchDialog }}
          key={activeLocale}
          i18n={docsI18n.provider(activeLocale)}
        >
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
