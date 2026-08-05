import { getBlogPost, BLOG_POSTS } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';

export function generateStaticParams() { return BLOG_POSTS.map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = getBlogPost(slug);
  if (!post) return { title: 'Não encontrado' };
  return { title: post.title + ' | SiglAI', description: post.excerpt, alternates: { canonical: `https://siglai.com/blog/${slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getBlogPost(slug); if (!post) notFound();
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}>
      <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link>
        <Link href="/blog" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Blog</Link>
      </div>
    </header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 60px' }}>
      <article className="card" style={{ padding: '32px 36px', fontSize: 15, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 8 }}>{post.date} · {post.readTime} · {post.category}</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 24px', lineHeight: 1.3 }}>{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.body.replace(/^## (.+)$/gm, '<h2 style="font-family:var(--font-display);font-size:20px;font-weight:800;margin:32px 0 12px;color:var(--accent);border-bottom:2px solid var(--border-default);padding-bottom:8px">$1</h2>').replace(/^### (.+)$/gm, '<h3 style="font-family:var(--font-display);font-size:16px;font-weight:700;margin:24px 0 8px;color:var(--text-primary)">$1</h3>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n\n/g, '</p><p style="margin:0 0 14px">').replace(/^(.+)$/gm, (l: string) => l.startsWith('<') ? l : '<p style="margin:0 0 14px">' + l + '</p>') }} />
      </article>
      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <Link href="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>🔍 Explorar ferramentas</Link>
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}>
      <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div>
    </footer>
  </>);
}
