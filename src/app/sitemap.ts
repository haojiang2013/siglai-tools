import { TOOLS } from '@/lib/tools';
import { BLOG_POSTS } from '@/lib/blog';

const BASE = 'https://siglai.com';

export default function sitemap() {
  const entries: Array<{ url: string; changeFrequency?: string; priority?: number }> = [
    { url: BASE, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE}/ranking`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE}/sobre`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/enviar`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/privacidade`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/termos`, changeFrequency: 'monthly', priority: 0.5 },
  ];
  const CAT_MAP: Record<string,string> = {
    'Chat IA':'chat-ia','Design':'design','Imagens':'imagens','Escrita':'escrita',
    'Programação':'codigo','Vídeo':'video','Áudio':'audio','Tradução':'traducao',
    'Negócios':'negocios','Pesquisa':'pesquisa','Educação':'educacao'
  };
  const cats = new Set<string>();
  TOOLS.filter(Boolean).forEach(t => t.categories.forEach(c => {
    const slug = CAT_MAP[c];
    if (slug) cats.add(slug);
  }));
  cats.forEach(slug => entries.push({ url: `${BASE}/categoria/${slug}`, changeFrequency: 'weekly', priority: 0.7 }));
  TOOLS.filter(Boolean).forEach(t => entries.push({ url: `${BASE}/ferramenta/${t.id}`, changeFrequency: 'weekly', priority: 0.7 }));
  BLOG_POSTS.forEach(p => entries.push({ url: `${BASE}/blog/${p.slug}`, changeFrequency: 'monthly', priority: 0.6 }));
  return entries;
}
