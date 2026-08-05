import { getToolById, getRelatedTools, TOOLS } from '@/lib/tools';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import FavBtn from '@/components/shared/FavoriteButton';
import CmpBtn from '@/components/shared/CompareButton';
import CmpBar from '@/components/shared/CompareBar';
import ShareButtons from '@/components/ShareButtons';

export function generateStaticParams() { return TOOLS.filter(Boolean).map(t => ({ slug: t.id })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const t = getToolById(slug);
  if (!t) return { title: 'Não encontrado' };
  return { title: `${t.name} — ${t.categories[0]} | SiglAI`, description: `${t.name}: ${t.desc.slice(0, 140)}. ${t.price}. ${t.lang}.`, openGraph: { title: `${t.name} — Ferramenta IA | SiglAI`, description: t.desc.slice(0, 160) }, alternates: { canonical: `https://siglai.com/ferramenta/${slug}` } };
}

function S({ title, children }: { title: string; children: React.ReactNode }) { return <section className="card" style={{ padding: '24px 28px' }}><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 800, color: 'var(--accent)', margin: '0 0 16px', borderBottom: '2px solid var(--border-default)', paddingBottom: 10 }}>{title}</h2>{children}</section>; }

function BackToTop() {
  return <script dangerouslySetInnerHTML={{__html:`
    (function(){var b=document.createElement('button');b.textContent='↑';b.style.cssText='position:fixed;bottom:32px;right:32px;z-index:500;width:44px;height:44px;border-radius:50%;background:var(--accent);color:#fff;border:none;cursor:pointer;font-size:20px;box-shadow:var(--shadow-elevated);display:none';document.body.appendChild(b);window.addEventListener('scroll',function(){b.style.display=window.scrollY>400?'block':'none'});b.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};})();
  `}} />;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = getToolById(slug); if (!t) notFound();
  const related = getRelatedTools(t.id, t.categories, 4);
  const p = t.pros || [], c = t.cons || [], f = t.faq || [], pt = t.pricingTiers || [], bf = t.bestFor || [];

  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: t.name, description: t.desc, url: `https://siglai.com/ferramenta/${slug}`, offers: { '@type': 'Offer', price: t.price, priceCurrency: 'USD' }, operatingSystem: t.platforms.join(','), applicationCategory: t.categories[0], aggregateRating: { '@type': 'AggregateRating', ratingValue: t.rating, reviewCount: 1 } }) }} />
    <Header />
    <div style={{ maxWidth: 'var(--container-w)', margin: '12px auto 0', padding: '0 24px', fontSize: 12, color: 'var(--text-tertiary)' }}><a href="/" style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}>Início</a> › <a href={`/categoria/${t.categories[0]?.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ /g,'-')}`} style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}>{t.categories[0]}</a> › <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{t.name}</span></div>
    <main style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '20px 24px 60px' }}>
      <BackToTop />
      <div className="card" style={{ padding: 32, marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <img src={`https://www.google.com/s2/favicons?domain=${t.domain}&sz=64`} alt="" width={72} height={72} style={{ borderRadius: 14, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 250 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 6 }}><h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900, margin: 0 }}>{t.name}</h1><span className={`tag tag-${t.origin}`}>{t.originLabel}</span></div>
            <a href={t.websiteUrl || `https://${t.domain}`} target="_blank" rel="noopener" style={{ color: 'var(--text-link)', fontSize: 14 }}>{t.domain} ↗</a>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--gold)', fontSize: 16 }}>{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)} <strong style={{ color: 'var(--text-primary)' }}>{t.rating}</strong></span>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--accent)' }}>{t.price}</strong>
              {t.priceSub && <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{t.priceSub}</span>}
            </div>
            {t.platforms.length > 0 && <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>{t.platforms.map(p => <span key={p} className="tag" style={{ background: 'var(--bg-muted)', color: 'var(--text-secondary)', fontSize: 11 }}>{p}</span>)}</div>}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
            <a href={t.websiteUrl || `https://${t.domain}`} target="_blank" rel="noopener" className="btn-primary" style={{ textDecoration: 'none', fontSize: 15, padding: '14px 28px', justifyContent: 'center' }}>🔗 Visitar site</a>
            <div style={{ display: 'flex', gap: 8 }}><FavBtn id={t.id} /><CmpBtn id={t.id} /></div>
            <ShareButtons url={`https://siglai.com/ferramenta/${slug}`} title={`${t.name} — SiglAI`} />
          </div>
        </div>
      </div>

      <div data-detail="grid" style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {bf.length > 0 && <S title="🎯 Para quem é"><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{bf.map((b, i) => <span key={i} style={{ padding: '8px 16px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: 99, fontSize: 13, fontWeight: 600 }}>{b}</span>)}</div></S>}
          <S title="📝 Descrição"><p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>{t.desc}</p></S>
          {(p.length > 0 || c.length > 0) && <S title="⚖️ Prós e Contras"><div data-proscons style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}><div style={{ background: 'var(--green-bg)', borderRadius: 'var(--radius)', padding: 20 }}><h4 style={{ color: 'var(--green)', margin: '0 0 10px', fontFamily: 'var(--font-display)' }}>✅ Vantagens</h4><ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{p.map((x, i) => <li key={i}>{x}</li>)}</ul></div><div style={{ background: 'var(--red-bg)', borderRadius: 'var(--radius)', padding: 20 }}><h4 style={{ color: 'var(--red)', margin: '0 0 10px', fontFamily: 'var(--font-display)' }}>⚠️ Desvantagens</h4><ul style={{ margin: 0, padding: '0 0 0 18px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{c.map((x, i) => <li key={i}>{x}</li>)}</ul></div></div></S>}
          {pt.length > 0 && <S title="💰 Planos"><div data-pricing style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(pt.length, 3)},1fr)`, gap: 12 }}>{pt.map((x, i) => <div key={i} style={{ background: i === 0 ? 'var(--green-bg)' : i === 1 ? 'var(--accent-light)' : 'var(--bg-hover)', borderRadius: 'var(--radius)', padding: '18px 16px', border: i === 1 ? '2px solid var(--accent)' : '1px solid var(--border-light)', position: 'relative' }}>{i === 1 && <span style={{ position: 'absolute', top: -10, right: 12, background: 'var(--accent)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 99 }}>Mais Popular</span>}<div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, marginBottom: 4 }}>{x.name}</div><div style={{ fontWeight: 700, fontSize: 16, color: 'var(--accent)', marginBottom: 12 }}>{x.price}</div><ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.8 }}>{x.features.map((fx, j) => <li key={j}>{fx}</li>)}</ul></div>)}</div></S>}
          {f.length > 0 && <S title="❓ Perguntas Frequentes"><div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{f.map((x, i) => <details key={i} style={{ background: 'var(--bg-hover)', borderRadius: 'var(--radius)', padding: '14px 18px', cursor: 'pointer' }}><summary style={{ fontWeight: 700, fontSize: 14 }}>{x.q}</summary><p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: '8px 0 0' }}>{x.a}</p></details>)}</div></S>}
          {related.length > 0 && <S title="🔗 Ferramentas similares"><div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{related.map(rt => <Link key={rt.id} href={`/ferramenta/${rt.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', textDecoration: 'none', color: 'inherit' }}><img src={`https://www.google.com/s2/favicons?domain=${rt.domain}&sz=32`} alt="" width={28} height={28} /><div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14 }}>{rt.name}</div><div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{rt.domain}</div></div><span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{rt.price}</span></Link>)}</div></S>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignSelf: 'start', position: 'sticky', top: 80 }}>
          <div className="card" style={{ padding: 20 }}><h3 style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: 'var(--accent)', margin: '0 0 14px', borderBottom: '2px solid var(--border-default)', paddingBottom: 8 }}>📋 Ficha Técnica</h3>
            {[{ l: 'Origem', v: t.originLabel }, { l: 'Idioma', v: t.lang }, { l: 'Preço', v: t.price }, { l: 'Grátis', v: t.free ? '✅ Sim' : '❌ Não' }, { l: 'Plataformas', v: t.platforms.join(' · ') }, { l: 'Categorias', v: t.categories.join(' · ') }].map((r, i, a) => <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: i < a.length - 1 ? 10 : 0, borderBottom: i < a.length - 1 ? '1px solid var(--border-light)' : 'none', marginBottom: i < a.length - 1 ? 10 : 0, fontSize: 13 }}><span style={{ color: 'var(--text-tertiary)' }}>{r.l}</span><span style={{ fontWeight: 600, textAlign: 'right', marginLeft: 12 }}>{r.v}</span></div>)}
          </div>
        </div>
      </div>
    </main>
    <CmpBar />
    <Footer />
  </>);
}

function Header() { return <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)', position: 'sticky', top: 0, zIndex: 100 }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Voltar</Link></div></header>; }
function Footer() { return <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>; }
