export type Lang = 'ja' | 'en';

export const LANGS: Lang[] = ['ja', 'en'];

export function getLangFromParam(param: string | undefined): Lang {
  return param === 'en' ? 'en' : 'ja';
}

export function getLangStaticPaths() {
  return [
    { params: { lang: undefined } },
    { params: { lang: 'en' } },
  ];
}

export function localePath(lang: Lang, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return lang === 'en' ? `/en${normalized}` : normalized;
}

export function isEntryInLang(id: string, lang: Lang): boolean {
  return id.startsWith(`${lang}/`);
}

export function stripLangPrefix(id: string, lang: Lang): string {
  return id.startsWith(`${lang}/`) ? id.slice(lang.length + 1) : id;
}
