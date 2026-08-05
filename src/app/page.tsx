'use client';
import { useState, useMemo, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { TOOLS } from '@/lib/tools';
import FavBtn from '@/components/shared/FavoriteButton';
import CmpBtn from '@/components/shared/CompareButton';
import CmpBar from '@/components/shared/CompareBar';
import NL from '@/components/NewsletterBanner';
import CookieBanner from '@/components/CookieBanner';

const CATS = [
  { k: 'all', l: 'Todas' }, { k: 'Chat IA', l: '💬 Chat IA' }, { k: 'Design', l: '🎨 Design' },
  { k: 'Imagens', l: '🖼️ Imagens' }, { k: 'Escrita', l: '✍️ Escrita' }, { k: 'Programação', l: '💻 Código' },
  { k: 'Vídeo', l: '📹 Vídeo' }, { k: 'Áudio', l: '🎵 Áudio' }, { k: 'Tradução', l: '🌐 Tradução' },
  { k: 'Negócios', l: '📊 Negócios' }, { k: 'Pesquisa', l: '🔍 Pesquisa' }, { k: 'Educação', l: '🎓 Educação' },
];

function Stars({ n, t }: { n: number; t: number }) { return <span style={{ display: 'inline-flex', gap: 1 }}>{Array.from({ length: t }, (_, i) => <span key={i} style={{ color: i < n ? 'var(--gold)' : 'var(--border-default)', fontSize: 14 }}>★</span>)}</span>; }

function HomeInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const [cat, setCat] = useState(sp.get('cat') || 'all');
  const [q, setQ] = useState(sp.get('q') || '');
  const sync = useCallback((c: string, qs: string) => {
    const p = new URLSearchParams();
    if (c !== 'all') p.set('cat', c);
    if (qs.trim()) p.set('q', qs.trim());
    const s = p.toString();
    router.replace(s ? `/?${s}` : '/', { scroll: false });
  }, [router]);
  useEffect(() => { sync(cat, q); }, [cat, q, sync]);
  const filtered = useMemo(() => {
    let r = TOOLS.filter(Boolean);
    if (cat !== 'all') r = r.filter(t => t.categories.includes(cat));
    if (q.trim()) { const l = q.toLowerCase(); r = r.filter(t => t.name.toLowerCase().includes(l) || t.desc.toLowerCase().includes(l) || t.categories.some(c => c.toLowerCase().includes(l))); }
    return r;
  }, [cat, q]);
  const br = TOOLS.filter(t => t.origin === 'br').length;
  const pt = TOOLS.filter(t => t.origin === 'pt').length;
  const af = TOOLS.filter(t => t.origin === 'af').length;
  const free = TOOLS.filter(t => t.free).length;
  const [showTop, setShowTop] = useState(false);
  if (typeof window !== 'undefined') {
    useState(() => { const cb = () => setShowTop(window.scrollY > 400); window.addEventListener('scroll', cb, { passive: true }); return () => window.removeEventListener('scroll', cb); });
  }

  return (<>
    <Header />
    <section data-hero style={{ textAlign: 'center', padding: '48px 20px 0' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: 99, fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
        <span style={{ width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%', animation: 'pulse 2s infinite' }} />Novas ferramentas toda semana
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 44, fontWeight: 900, letterSpacing: '-.03em', lineHeight: 1.15, marginBottom: 12 }}>Encontre as melhores<br /><span style={{ background: 'linear-gradient(135deg,var(--accent),#1A8B5A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ferramentas de IA</span></h1>
      <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 20px' }}>O diretório de inteligência artificial em português. Descubra, compare e escolha.</p>
      <div style={{ display: 'flex', alignItems: 'center', maxWidth: 520, margin: '0 auto', border: '2px solid var(--border-default)', borderRadius: 99, background: 'var(--bg-surface)', transition: 'border-color .2s' }} className="hero-search">
        <input type="text" value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar ferramentas... (ex: imagens, chat, vídeo)" style={{ flex: 1, border: 'none', outline: 'none', padding: '14px 20px', fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-primary)', background: 'transparent' }} />
        <button style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 18, margin: 4, flexShrink: 0 }}>🔍</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 40, flexWrap: 'wrap', paddingBottom: 32 }}>
        {[{ n: TOOLS.length, l: 'Ferramentas' }, { n: br, l: '🇧🇷 Brasil' }, { n: pt, l: '🇵🇹 Portugal' }, { n: af, l: '🌍 África' }, { n: free, l: '🆓 Grátis' }].map(s => <div key={s.l} style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius)', padding: '14px 18px', textAlign: 'center', minWidth: 90 }}><div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)' }}>{s.n}</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 4 }}>{s.l}</div></div>)}
      </div>
    </section>

    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, padding: '0 24px 20px', maxWidth: 'var(--container-w)', margin: '0 auto' }}>
      {CATS.map(c => <button key={c.k} onClick={() => setCat(c.k)} style={cat === c.k ? { background: 'var(--accent)', color: '#fff', borderRadius: 99, fontSize: 13, padding: '8px 16px', border: '2px solid var(--accent)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 600, transition: 'all .15s' } : { background: 'var(--bg-surface)', color: 'var(--text-secondary)', borderRadius: 99, fontSize: 13, padding: '8px 16px', border: '2px solid var(--border-default)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 600, transition: 'all .15s' }}>{c.l}</button>)}
    </div>

    <div style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', borderBottom: '1px solid var(--border-default)', padding: '12px 0', marginBottom: 24 }}>
      <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)', flexWrap: 'wrap', gap: 8 }}>
        <span><strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> de {TOOLS.length} ferramentas</span>
        {cat !== 'all' && <button onClick={() => setCat('all')} style={{ padding: '2px 10px', borderRadius: 99, border: '1px solid var(--border-default)', background: 'var(--bg-surface)', cursor: 'pointer', fontSize: 11, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>✕ Limpar</button>}
      </div>
    </div>

    <div data-tool-grid style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(310px,1fr))', gap: 16 }}>
      {filtered.length === 0 ? (
        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px', color: 'var(--text-tertiary)' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' }}>Nenhuma ferramenta encontrada</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>Tente outro termo de busca ou categoria</div>
          <button onClick={() => { setCat('all'); setQ(''); }} style={{ marginTop: 16, padding: '10px 24px', borderRadius: 99, border: '2px solid var(--accent)', background: 'transparent', color: 'var(--accent)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}>Limpar filtros</button>
        </div>
      ) : filtered.map((t, i) => (
        <Link key={t.id} href={`/ferramenta/${t.id}`} className="card animate-card" style={{ animationDelay: `${i * 0.03}s`, position: 'relative' }}>
          <span style={{ position: 'absolute', top: 12, right: 12 }}><span className={`tag tag-${t.origin}`}>{t.originLabel}</span></span>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 8, paddingRight: 70 }}>
            <span data-favicon={`${t.domain}|${t.name.charAt(0)}|${t.origin}`} style={{ width:40,height:40,borderRadius:8,flexShrink:0,overflow:'hidden',display:'inline-block' }}><img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=64`} alt="" width={40} height={40} style={{display:'block'}} onError={e=>{const p=(e.target as HTMLElement).parentElement;if(p){const c=t.origin==='br'?'var(--tag-br-bg)':t.origin==='pt'?'var(--tag-pt-bg)':t.origin==='af'?'var(--tag-af-bg)':'var(--tag-global-bg)';p.innerHTML='<span style=display:flex;align-items:center;justify-content:center;width:40px;height:40px;font-weight:900;font-size:18px;background:'+c+'>'+t.name.charAt(0)+'</span>'}}} /></span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, lineHeight: 1.3 }}>{t.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{t.domain}</div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 10, flex: 1 }}>{t.desc}</p>
          <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}><span className="tag tag-lang">{t.lang}</span>{t.free && <span className="tag tag-free">Grátis</span>}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--border-light)', fontSize: 12 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Stars n={t.stars} t={5} /><strong style={{ fontSize: 13 }}>{t.rating}</strong></span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><strong style={{ fontSize: 14, color: 'var(--accent)' }}>{t.price}</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border-light)' }}><FavBtn id={t.id} size="sm" /><CmpBtn id={t.id} /></div>
        </Link>
      ))}
    </div>

    <NL />
    <CmpBar />
    <Footer />
    <CookieBanner />
    {showTop && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ position: 'fixed', bottom: 32, right: 32, zIndex: 500, width: 44, height: 44, borderRadius: '50%', background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 20, boxShadow: 'var(--shadow-elevated)' }}>↑</button>}
  </>);
}

function Header() {
  return <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)', position: 'sticky', top: 0, zIndex: 100 }}>
    <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, gap: 16 }}>
      <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, letterSpacing: '-.02em', color: 'var(--accent)', textDecoration: 'none' }}>SiglAI<span style={{ fontWeight: 500, fontSize: 13, color: 'var(--text-secondary)', marginLeft: 8 }}>Diretório IA</span></Link>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Link href="/favoritos" style={{ fontSize: 14, color: 'var(--text-secondary)', textDecoration: 'none' }}>❤️</Link>
        <button onClick={() => { const h = document.documentElement; h.setAttribute('data-theme', h.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); try { localStorage.setItem('siglai-theme', h.getAttribute('data-theme') || 'light'); } catch { } }} style={{ width: 36, height: 36, border: '1px solid var(--border-default)', borderRadius: '50%', background: 'var(--bg-surface)', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🌓</button>
        <Link href="/enviar" className="btn btn-primary" style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}>+ Sugerir</Link>
      </div>
    </div>
  </header>;
}

function Footer() {
  return <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px', marginTop: 40 }}>
    <div data-footer-cols style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', gap: 60, flexWrap: 'wrap' }}>
      <div><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 800, marginBottom: 12, color: 'var(--accent)' }}>Categorias</h3><Link href="/categoria/chat-ia" style={fl}>Chat IA</Link><Link href="/categoria/imagens" style={fl}>Imagens</Link><Link href="/categoria/escrita" style={fl}>Escrita</Link><Link href="/categoria/codigo" style={fl}>Código</Link></div>
      <div><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 800, marginBottom: 12, color: 'var(--accent)' }}>Região</h3><Link href="/" style={fl}>🇧🇷 Brasil</Link><Link href="/" style={fl}>🇵🇹 Portugal</Link><Link href="/categoria/chat-ia" style={fl}>🌍 África</Link></div>
      <div><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 800, marginBottom: 12, color: 'var(--accent)' }}>SiglAI</h3><Link href="/ranking" style={fl}>🏆 Ranking</Link><Link href="/sobre" style={fl}>Sobre nós</Link><Link href="https://jpailist.com" style={fl}>🇯🇵 日本語 (JPAIList)</Link><Link href="https://todasia.com" style={fl}>🇪🇸 Español (TodasIA)</Link><Link href="/enviar" style={fl}>Sugerir ferramenta</Link><Link href="/privacidade" style={fl}>Privacidade</Link><Link href="/termos" style={fl}>Termos de uso</Link><Link href="mailto:ola@siglai.com" style={fl}>Contato</Link></div>
    </div>
    <div style={{ maxWidth: 'var(--container-w)', margin: '20px auto 0', padding: '16px 24px 0', borderTop: '1px solid var(--border-light)', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI — Diretório de IA em português</div>
  </footer>;
}
const fl: React.CSSProperties = { display: 'block', fontSize: 13, color: 'var(--text-secondary)', padding: '3px 0', textDecoration: 'none' };
export default function Home() { return <Suspense fallback={<div style={{ padding: 60, textAlign: 'center', color: 'var(--text-tertiary)' }}>Carregando…</div>}><HomeInner /></Suspense>; }
