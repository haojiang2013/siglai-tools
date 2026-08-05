'use client';

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontSize: 13 }}>
    <a href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encoded}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 99, background: '#25D366', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 12 }}>WhatsApp</a>
    <a href={`https://x.com/intent/tweet?url=${encoded}&text=${encodedTitle}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 99, background: '#000', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 12 }}>X</a>
    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 99, background: '#1877F2', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: 12 }}>Facebook</a>
    <a href={`mailto:?subject=${encodedTitle}&body=${encoded}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 99, border: '1px solid var(--border-default)', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 600, fontSize: 12 }}>Email</a>
  </div>;
}
