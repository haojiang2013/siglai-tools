import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog de IA em Português | SiglAI',
  description: 'Guias, comparações e notícias sobre ferramentas de inteligência artificial para lusófonos.',
  alternates: { canonical: 'https://siglai.com/blog' },
};

export default function BlogPage() {
  const posts = BLOG_POSTS.sort((a, b) => b.date.localeCompare(a.date));
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}>
      <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link>
        <Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link>
      </div>
    </header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 60px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900, margin: '0 0 8px' }}>📝 Blog</h1>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 32 }}>Guias, comparações e novidades sobre IA em português.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {posts.map(post => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card" style={{ textDecoration: 'none', color: 'inherit', padding: '24px 28px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>{post.date} · {post.readTime} · {post.category}</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, margin: '0 0 8px' }}>{post.title}</h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}>
      <div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div>
    </footer>
  </>);
}
