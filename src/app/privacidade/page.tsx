import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade | SiglAI',
  description: 'Política de privacidade do SiglAI. Saiba como tratamos os seus dados.',
  alternates: { canonical: 'https://siglai.com/privacidade' },
};

export default function Page() {
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 60px' }}>
      <div className="card" style={{ padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 24px' }}>Política de Privacidade</h1>
        <p>O SiglAI respeita a sua privacidade. Esta política descreve como tratamos os seus dados, em conformidade com o Regulamento Geral de Proteção de Dados (GDPR) da União Europeia e a Lei Geral de Proteção de Dados do Brasil (LGPD).</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>1. Dados recolhidos</h2>
        <p>Recolhemos dados de uso anónimos através do Google Analytics e cookies técnicos necessários ao funcionamento do site.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>2. Finalidade</h2>
        <p>Os dados são utilizados exclusivamente para melhorar a experiência de navegação e analisar o tráfego do site. Não vendemos nem partilhamos dados pessoais com terceiros.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>3. Contacto</h2>
        <p>Para exercer os seus direitos de acesso, retificação ou eliminação: <a href="mailto:ola@siglai.com" style={{ color: 'var(--accent)' }}>ola@siglai.com</a></p>
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
