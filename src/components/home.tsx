import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpenText, ExternalLink, FolderGit2, UserRound } from 'lucide-react';
import type { Language } from '@/lib/i18n';

const copy = {
  en: {
    title: 'Akara Docs',
    description: 'Project documentation, technical notes, and references for Akara Chen’s work.',
    primary: 'Open docs',
    secondary: 'Visit akr.moe',
    sections: [
      {
        icon: BookOpenText,
        title: 'Luna',
        description: 'Coding-agent orchestration: setup, workflows, operations, and references.',
        href: '/en/luna',
        label: 'Read docs',
      },
      {
        icon: FolderGit2,
        title: 'Project index',
        description:
          'Confetti, Create Akrc, Create Kiwi, Magic Alias, Nashi, Seaweed, UmiJS, Ant Design, and more.',
        href: 'https://akr.moe/project/',
        label: 'See projects',
      },
      {
        icon: UserRound,
        title: 'Akara Chen',
        description: 'Personal site, blog, project index, and public links on akr.moe.',
        href: 'https://akr.moe',
        label: 'Visit site',
      },
    ],
  },
  cn: {
    title: 'Akara Docs',
    description: 'Akara Chen 的项目文档、技术笔记和参考资料。',
    primary: '打开文档',
    secondary: '访问 akr.moe',
    sections: [
      {
        icon: BookOpenText,
        title: 'Luna',
        description: 'Coding-agent 编排：安装、工作流、运维和参考。',
        href: '/cn/luna',
        label: '阅读文档',
      },
      {
        icon: FolderGit2,
        title: '项目索引',
        description: 'Confetti、Create Akrc、Create Kiwi、Magic Alias、Nashi、Seaweed、UmiJS、Ant Design 等。',
        href: 'https://akr.moe/project/',
        label: '查看项目',
      },
      {
        icon: UserRound,
        title: 'Akara Chen',
        description: '个人站、博客、项目索引和公开链接都在 akr.moe。',
        href: 'https://akr.moe',
        label: '访问主页',
      },
    ],
  },
} satisfies Record<Language, unknown>;

type HomePageProps = {
  lang: Language;
};

export function HomePage({ lang }: HomePageProps) {
  const t = copy[lang] as (typeof copy)['en'];

  return (
    <main className="flex-1">
      <section className="mx-auto flex min-h-[calc(100vh-var(--fd-nav-height))] w-full max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight tracking-normal text-fd-foreground sm:text-5xl lg:text-6xl">
              <a href={`/${lang}/luna`} className="transition-colors hover:text-fd-primary">
                {t.title}
              </a>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-fd-muted-foreground sm:text-lg">
              {t.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/$lang/$"
                params={{ lang, _splat: 'luna' }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
              >
                {t.primary}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href="https://akr.moe"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-fd-border bg-fd-background px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
              >
                {t.secondary}
                <ExternalLink className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="grid gap-3">
            {t.sections.map((item) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith('http');

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className="rounded-lg border border-fd-border bg-fd-card p-5 shadow-sm"
                >
                  <div className="mb-4 flex size-10 items-center justify-center rounded-md border border-fd-border bg-fd-muted text-fd-muted-foreground">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <h2 className="text-base font-semibold text-fd-foreground">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-fd-primary">
                    {item.label}
                    {isExternal ? (
                      <ExternalLink className="size-4" aria-hidden />
                    ) : (
                      <ArrowRight className="size-4" aria-hidden />
                    )}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
