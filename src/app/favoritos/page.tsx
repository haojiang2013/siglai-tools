'use client';
import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSavedTools } from '@/hooks/useSavedTools';
import { getTools } from '@/lib/tools';
import type { Tool } from '@/lib/types';
import FavBtn from '@/components/shared/FavoriteButton';
import CmpBtn from '@/components/shared/CompareButton';
import CmpBar from '@/components/shared/CompareBar';

export default function Page() {
  const { state } = useSavedTools();
  const [tools, setTools] = useState<Tool[]>([]);
  const [q, setQ] = useState('');
  useEffect(() => { const all = getTools(); const s = new Set(state.favorites); setTools(all.filter(t => s.has(t.id))); }, [state.favorites.join(',')]);
  const filtered = useMemo(() => {
    if (!q.trim()) return tools;
    const l = q.toLowerCase();
    return tools.filter(t => t.name.toLowerCase().includes(l) || t.desc.toLowerCase().includes(l) || t.categories.some(c => c.toLowerCase().includes(l)));
  }, [tools, q]);
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <CmpBar />
    <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px 24px 60px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, margin: '0 0 16px' }}>❤️ Favoritos</h1>
      {tools.length > 0 && <div style={{ marginBottom: 20, maxWidth: 400 }}><input type="text" value={q} onChange={e => setQ(e.target.value)} placeholder="Filtrar favoritos..." style={{ width: '100%', padding: '10px 16px', borderRadius: 99, border: '2px solid var(--border-default)', fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-primary)', background: 'var(--bg-surface)', outline: 'none' }} /></div>}
      {tools.length === 0 ? <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-tertiary)' }}><div style={{ fontSize: 40, marginBottom: 12 }}>🤍</div><div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' }}>Nenhum favorito ainda</div><div style={{ fontSize: 13, marginTop: 4 }}>Clique em 🤍 em qualquer ferramenta</div><Link href="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: 20, textDecoration: 'none' }}>Explorar ferramentas</Link></div>
        : filtered.length === 0 ? <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>Nenhum resultado para "{q}"</div>
        : <div data-tool-grid style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 16 }}>{filtered.map(t => <Link key={t.id} href={`/ferramenta/${t.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit', position: 'relative' }}><span style={{ position: 'absolute', top: 12, right: 12 }}><span className={`tag tag-${t.origin}`}>{t.originLabel}</span></span><div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8, paddingRight: 70 }}><img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=32`} alt="" width={40} height={40} style={{ borderRadius: 8 }} /><div><div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15 }}>{t.name}</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{t.domain}</div></div></div><p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 10 }}>{t.desc}</p><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--border-light)' }}><strong style={{ fontSize: 14, color: 'var(--accent)' }}>{t.price}</strong><div style={{ display: 'flex', gap: 8 }}><FavBtn id={t.id} size="sm" /><CmpBtn id={t.id} /></div></div></Link>)}</div>}
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
