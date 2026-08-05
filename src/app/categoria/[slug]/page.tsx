import { TOOLS } from '@/lib/tools';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const CATS: Record<string, { name: string; icon: string; desc: string }> = {
  'chat-ia': { name: 'Chat IA', icon: '💬', desc: 'Assistentes conversacionais com inteligência artificial.' },
  'design': { name: 'Design', icon: '🎨', desc: 'Ferramentas de design gráfico e criatividade com IA.' },
  'imagens': { name: 'Imagens', icon: '🖼️', desc: 'Geração e edição de imagens com inteligência artificial.' },
  'escrita': { name: 'Escrita', icon: '✍️', desc: 'Assistentes de redação e correção de textos com IA.' },
  'codigo': { name: 'Programação', icon: '💻', desc: 'Assistentes de código e desenvolvimento com IA.' },
  'video': { name: 'Vídeo', icon: '📹', desc: 'Criação e edição de vídeo com inteligência artificial.' },
  'audio': { name: 'Áudio', icon: '🎵', desc: 'Síntese de voz, música e edição de áudio com IA.' },
  'traducao': { name: 'Tradução', icon: '🌐', desc: 'Tradução automática com inteligência artificial.' },
  'negocios': { name: 'Negócios', icon: '📊', desc: 'Ferramentas IA para negócios e produtividade.' },
  'pesquisa': { name: 'Pesquisa', icon: '🔍', desc: 'Motores de busca e assistentes de pesquisa com IA.' },
  'educacao': { name: 'Educação', icon: '🎓', desc: 'Plataformas de aprendizagem com inteligência artificial.' },
};

export function generateStaticParams() { return Object.keys(CATS).map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const m = CATS[slug]; if (!m) return { title: 'Não encontrado' };
  return { title: `${m.name} — Categoria | SiglAI`, description: m.desc, alternates: { canonical: `https://siglai.com/categoria/${slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const m = CATS[slug]; if (!m) notFound();
  const n = m.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tools = TOOLS.filter(t => t.categories.some(c => c.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') === n));
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '40px 24px 60px' }}>
      <div className="card" style={{ padding: '28px 32px', marginBottom: 24 }}><h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, margin: '0 0 8px' }}>{m.icon} {m.name}</h1><p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0 }}>{m.desc} ({tools.length} ferramentas)</p></div>
      <div data-tool-grid style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 14 }}>
        {tools.map(t => <Link key={t.id} href={`/ferramenta/${t.id}`} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '18px 20px', textDecoration: 'none', color: 'inherit', transition: 'border-color .15s' }}><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=32`} alt="" width={32} height={32} /><div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14 }}>{t.name}</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{t.domain}</div></div><span className={`tag tag-${t.origin}`}>{t.originLabel}</span></div></Link>)}
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
