'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getTools } from '@/lib/tools';
import type { Tool } from '@/lib/types';

function Inner() {
  const sp = useSearchParams();
  const ids = sp.get('ids')?.split(',').filter(Boolean) || [];
  const [tools, setTools] = useState<Tool[]>([]);
  useEffect(() => { const all = getTools(); const s = new Set(ids); setTools(all.filter(t => s.has(t.id))); }, [ids.join(',')]);
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '40px 24px 60px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, margin: '0 0 20px' }}>📊 Comparar Ferramentas</h1>
      {tools.length < 2 ? <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-tertiary)' }}><div style={{ fontSize: 40, marginBottom: 12 }}>📊</div><div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' }}>Selecione 2–4 ferramentas para comparar</div><div style={{ fontSize: 13, marginTop: 4 }}>Use o botão ☐ Comparar nas ferramentas</div><Link href="/" className="btn btn-primary" style={{ display: 'inline-block', marginTop: 20, textDecoration: 'none' }}>Explorar</Link></div>
        : <div style={{ overflowX: 'auto' }}><table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 500, background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)' }}><thead><tr style={{ background: 'var(--bg-muted)' }}><th style={{ padding: '14px 16px', fontSize: 12, fontWeight: 700, textAlign: 'left' }}>Característica</th>{tools.map(t => <th key={t.id} style={{ padding: '14px 16px', fontSize: 14, fontWeight: 800, textAlign: 'center', fontFamily: 'var(--font-display)', color: 'var(--accent)' }}>{t.name}</th>)}</tr></thead>
          <tbody>{[{ l: 'Preço', v: (t: Tool) => <strong>{t.price}</strong> }, { l: 'Idioma', v: (t: Tool) => t.lang }, { l: 'Grátis', v: (t: Tool) => t.free ? '✅' : '❌' }, { l: 'Rating', v: (t: Tool) => <span>⭐ {t.rating}/5</span> }, { l: 'Origem', v: (t: Tool) => t.originLabel }, { l: 'Categorias', v: (t: Tool) => <span style={{ fontSize: 11 }}>{t.categories.join(' · ')}</span> }, { l: 'Plataformas', v: (t: Tool) => <span style={{ fontSize: 11 }}>{t.platforms.join(' · ')}</span> }, { l: 'Vantagens', v: (t: Tool) => <ul style={{ margin: 0, padding: '0 0 0 14px', fontSize: 11, lineHeight: 1.6 }}>{t.pros?.slice(0, 3).map((p: string, i: number) => <li key={i}>{p}</li>)}</ul> }, { l: 'Desvantagens', v: (t: Tool) => <ul style={{ margin: 0, padding: '0 0 0 14px', fontSize: 11, lineHeight: 1.6 }}>{t.cons?.slice(0, 3).map((c: string, i: number) => <li key={i}>{c}</li>)}</ul> }].map((r, i) => <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}><td style={{ padding: '12px 16px', fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', background: 'var(--bg-muted)', whiteSpace: 'nowrap' }}>{r.l}</td>{tools.map(t => <td key={t.id} style={{ padding: '12px 16px', fontSize: 13, verticalAlign: 'top' }}>{r.v(t)}</td>)}</tr>)}</tbody></table></div>}
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
export default function Page() { return <Suspense fallback={<div style={{ padding: 60, textAlign: 'center', color: 'var(--text-tertiary)' }}>Carregando…</div>}><Inner /></Suspense>; }
