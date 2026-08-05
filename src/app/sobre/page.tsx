import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sobre Nós | SiglAI', description: 'SiglAI é o diretório de ferramentas IA em português. Conheça a nossa missão e história.', alternates: { canonical: 'https://siglai.com/sobre' } };

export default function Page() {
  return (<>
    <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-default)' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}><Link href="/" style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 900, color: 'var(--accent)', textDecoration: 'none' }}>SiglAI</Link><Link href="/" className="btn btn-outline" style={{ textDecoration: 'none' }}>← Início</Link></div></header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 60px' }}>
      <div className="card" style={{ padding: '32px 36px', fontSize: 14, lineHeight: 1.9, color: 'var(--text-secondary)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 900, color: 'var(--text-primary)', margin: '0 0 24px' }}>Sobre o SiglAI</h1>
        <p>O SiglAI é o diretório de inteligência artificial em português mais completo da web. Cobrimos o mercado lusófono global: 🇧🇷 Brasil, 🇵🇹 Portugal, 🇦🇴 Angola, 🇲🇿 Moçambique e demais países de língua portuguesa.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>🎯 Missão</h2>
        <p>Ajudar os 280 milhões de lusófonos a descobrir, comparar e escolher as melhores ferramentas de IA. Cobrimos desde startups brasileiras e portuguesas até às plataformas globais.</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>📊 Dados</h2>
        <ul style={{ paddingLeft: 20 }}><li>50+ ferramentas catalogadas</li><li>11 categorias</li><li>4 regiões (Brasil, Portugal, África, Global)</li><li>Atualizado semanalmente</li></ul>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)', margin: '28px 0 12px' }}>📬 Contato</h2>
        <p>Sugira ferramentas ou reporte erros: <Link href="/enviar" style={{ color: 'var(--accent)' }}>formulário de sugestão</Link> ou <a href="mailto:ola@siglai.com" style={{ color: 'var(--accent)' }}>ola@siglai.com</a></p>
      </div>
    </main>
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border-default)', padding: '40px 0 20px' }}><div style={{ maxWidth: 'var(--container-w)', margin: '0 auto', textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)' }}>© 2026 SiglAI</div></footer>
  </>);
}
