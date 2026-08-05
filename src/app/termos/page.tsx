import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termos de Uso | SiglAI',
  description: 'Termos de uso do SiglAI. Condições para utilização do diretório de ferramentas IA.',
  alternates: { canonical: 'https://siglai.com/termos' },
};

export default function Page() {
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 60px' }}>
      <div className="card" style={{ padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 24px' }}>Termos de Uso</h1>
        <p>Ao utilizar o SiglAI, concorda com estes termos. Se não concordar, não utilize o site.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>1. Serviço</h2>
        <p>O SiglAI é um diretório de ferramentas de IA. Não nos responsabilizamos pelo conteúdo, funcionamento ou práticas das ferramentas listadas.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>2. Propriedade intelectual</h2>
        <p>Os nomes e logótipos das ferramentas pertencem aos respetivos proprietários. O conteúdo original do SiglAI está protegido por direitos de autor.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>3. Ligações externas</h2>
        <p>O SiglAI contém ligações para sites externos. Não nos responsabilizamos pelo conteúdo de terceiros.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>4. Contacto</h2>
        <p><a href="mailto:ola@siglai.com" style={{ color: 'var(--accent)' }}>ola@siglai.com</a></p>
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
