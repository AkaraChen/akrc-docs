import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { getLayoutTabs } from 'fumadocs-ui/layouts/shared';
import { createServerFn } from '@tanstack/react-start';
import { i18n } from '@/lib/i18n';
import { markdownPathToSlugs, source } from '@/lib/source';
import browserCollections from 'collections/browser';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { baseOptions } from '@/lib/layout.shared';
import { gitConfig } from '@/lib/shared';
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { Suspense } from 'react';
import { useMDXComponents } from '@/components/mdx';

export const Route = createFileRoute('/$lang/docs/$')({
  component: Page,
  loader: async ({ params }) => {
    const slugs = params._splat?.split('/') ?? [];
    const data = await loader({ data: { lang: params.lang, slugs } });
    await clientLoader.preload(data.path);
    return data;
  },
});

const loader = createServerFn({
  method: 'GET',
})
  .inputValidator((input: { lang: string; slugs: string[] }) => input)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data }) => {
    if (!i18n.languages.includes(data.lang as (typeof i18n.languages)[number])) {
      throw notFound();
    }

    const page = source.getPage(markdownPathToSlugs(data.slugs), data.lang);
    if (!page) throw notFound();

    const safeUrl = page.url.replace(/^\//, '');
    const suffix = safeUrl.startsWith('docs/')
      ? safeUrl.slice('docs/'.length)
      : safeUrl;

    return {
      path: page.path,
      markdownUrl: `/${data.lang}/docs/${suffix}.md`,
      pageTree: await source.serializePageTree(source.getPageTree(data.lang)),
      locale: data.lang,
    };
  });

const clientLoader = browserCollections.docs.createClientLoader({
  component(
    { toc, frontmatter, default: MDX },
    {
      markdownUrl,
      path,
    }: {
      markdownUrl: string;
      path: string;
    },
  ) {
    return (
      <DocsPage toc={toc}>
        <DocsTitle>{frontmatter.title}</DocsTitle>
        <DocsDescription>{frontmatter.description}</DocsDescription>
        <div className="flex flex-row gap-2 items-center border-b -mt-4 pb-6">
          <MarkdownCopyButton markdownUrl={markdownUrl} />
          <ViewOptionsPopover
            markdownUrl={markdownUrl}
            githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${path}`}
          />
        </div>
        <DocsBody>
          <MDX components={useMDXComponents()} />
        </DocsBody>
      </DocsPage>
    );
  },
});

function Page() {
  const { pageTree, path, markdownUrl, locale } = useFumadocsLoader(Route.useLoaderData());
  const tabs = [
    {
      title: locale === 'cn' ? '中文文档' : 'Documentation',
      url: `/${locale}/docs`,
      description: locale === 'cn' ? '中文文档' : 'Main documentation',
    },
    ...getLayoutTabs(pageTree),
  ];

  return (
    <DocsLayout
      {...baseOptions()}
      tree={pageTree}
      tabs={tabs}
    >
      <Link to={markdownUrl} hidden />
      <Suspense>{clientLoader.useContent(path, { markdownUrl, path })}</Suspense>
    </DocsLayout>
  );
}
