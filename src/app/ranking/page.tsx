import { TOOLS } from '@/lib/tools';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Ranking de Ferramentas IA | SiglAI', description: 'As melhores ferramentas de IA ordenadas por avaliação. Descubra as mais populares em português.', alternates: { canonical: 'https://siglai.com/ranking' } };

export default function Page() {
  const ranked = TOOLS.filter(Boolean).sort((a, b) => (b.rating || 0) - (a.rating || 0));
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '40px 24px 60px' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}><h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900, margin: '0 0 8px' }}>🏆 Ranking de Ferramentas IA</h1><p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>As {ranked.length} melhores ferramentas ordenadas por avaliação</p></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {ranked.map((t, i) => <Link key={t.id} href={`/ferramenta/${t.id}`} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', textDecoration: 'none', color: 'inherit' }}><span style={{ fontSize: 22, fontWeight: 900, color: i < 3 ? 'var(--gold)' : 'var(--text-tertiary)', minWidth: 36, textAlign: 'center' }}>{i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}</span><img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=32`} alt="" width={32} height={32} /><div style={{ flex: 1 }}><div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>{t.name}</div><div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{t.desc.slice(0, 80)}…</div></div><span className={`tag tag-${t.origin}`}>{t.originLabel}</span><span>{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)} <strong>{t.rating}</strong></span></Link>)}
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
