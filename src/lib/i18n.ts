import { defineI18n } from 'fumadocs-core/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'cn'],
  fallbackLanguage: null,
});

export type Language = (typeof i18n.languages)[number];

export const defaultLanguage = i18n.defaultLanguage;

export function isSupportedLanguage(lang: string | undefined): lang is Language {
  return i18n.languages.includes(lang as Language);
}
