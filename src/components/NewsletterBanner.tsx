'use client';
import { useState } from 'react';

export default function NewsletterBanner() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  function submit(e: React.FormEvent) { e.preventDefault(); if (!email.trim()) return; window.location.href = `mailto:ola@siglai.com?subject=Newsletter%20SiglAI&body=Inscrever:%20${encodeURIComponent(email)}`; setSent(true); setEmail(''); }
  return <section style={{ background: 'linear-gradient(135deg,var(--accent),#1A8B5A)', color: '#fff', textAlign: 'center', padding: '48px 24px', marginTop: 20 }}>
    <div style={{ maxWidth: 520, margin: '0 auto' }}><div style={{ fontSize: 28, marginBottom: 8 }}>📩</div><h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, margin: '0 0 8px' }}>Receba as melhores ferramentas de IA</h2><p style={{ fontSize: 14, opacity: .85, margin: '0 0 20px' }}>Toda semana, uma seleção curada para lusófonos. Grátis, sem spam.</p>
      {sent ? <div style={{ background: 'rgba(255,255,255,.2)', borderRadius: 99, padding: '12px 24px', fontSize: 15, fontWeight: 700 }}>✅ Obrigado por subscrever!</div> : <form onSubmit={submit} style={{ display: 'flex', maxWidth: 420, margin: '0 auto', background: '#fff', borderRadius: 99, overflow: 'hidden' }}><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Seu email" required style={{ flex: 1, border: 'none', outline: 'none', padding: '14px 20px', fontFamily: 'var(--font-sans)', fontSize: 14, color: '#333' }} /><button type="submit" style={{ background: 'var(--accent)', color: '#fff', border: 'none', padding: '14px 24px', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Inscrever</button></form>}
    </div>
  </section>;
}
