import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { getLangFromParam, getLangStaticPaths, isEntryInLang, localePath, stripLangPrefix } from '../../i18n';

export const getStaticPaths = getLangStaticPaths;

export async function GET(context) {
  const lang = getLangFromParam(context.params.lang);

  const blog = await getCollection('blog', ({ id, data }) => {
    if (!isEntryInLang(id, lang)) return false;
    return import.meta.env.PROD ? data.draft !== true : true;
  });
  const misc = await getCollection('misc', ({ id, data }) => {
    if (!isEntryInLang(id, lang)) return false;
    return import.meta.env.PROD ? data.draft !== true : true;
  });

  const allPosts = [...blog, ...misc];

  allPosts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: 'LICJAR.XYZ',
    description: lang === 'en' ? 'Blog and misc' : 'ブログとその他',
    site: context.site,
    items: allPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.desc,
      link: localePath(lang, `/${post.collection}/${stripLangPrefix(post.id, lang)}/`),
    })),
  });
}
