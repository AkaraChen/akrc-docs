import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { defaultTranslations, defineI18nUI } from 'fumadocs-ui/i18n';
import { appName, gitConfig } from './shared';
import { i18n as coreI18n } from '@/lib/i18n';

export const docsI18n = defineI18nUI(coreI18n, {
  en: {
    displayName: 'English',
  },
  cn: {
    ...defaultTranslations,
    displayName: '中文',
    search: '搜尋文檔',
  },
});

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    i18n: true,
  };
}
