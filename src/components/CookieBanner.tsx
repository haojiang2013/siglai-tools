'use client';
import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { if (typeof window !== 'undefined' && !localStorage.getItem('siglai-cookie')) setShow(true); }, []);
  if (!show) return null;
  return <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999, background: 'var(--bg-surface)', borderTop: '2px solid var(--border-default)', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap', boxShadow: '0 -4px 20px rgba(0,0,0,.1)', fontSize: 13 }}>
    <span style={{ color: 'var(--text-secondary)' }}>🍪 Utilizamos cookies para melhorar a sua experiência. Consulte a nossa <a href="/privacidade" style={{ color: 'var(--accent)' }}>política de privacidade</a>.</span>
    <div style={{ display: 'flex', gap: 8 }}>
      <button onClick={() => { localStorage.setItem('siglai-cookie', 'true'); setShow(false); }} className="btn-primary" style={{ whiteSpace: 'nowrap' }}>Aceitar</button>
      <button onClick={() => { localStorage.setItem('siglai-cookie', 'false'); setShow(false); }} className="btn-outline" style={{ whiteSpace: 'nowrap' }}>Recusar</button>
    </div>
  </div>;
}
