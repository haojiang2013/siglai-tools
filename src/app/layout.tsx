import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SiglAI — Diretório de Ferramentas IA em Português", template: "%s | SiglAI" },
  description: "O diretório de inteligência artificial em português. Descubra, compare e escolha entre as melhores ferramentas IA para lusófonos.",
  keywords: "ferramentas IA, inteligência artificial, diretório IA, ChatGPT, português, Brasil, Portugal, Angola, IA grátis",
  robots: "index, follow",
  openGraph: {
    type: "website", locale: "pt", siteName: "SiglAI",
    title: "SiglAI — Diretório de Ferramentas IA em Português",
    description: "O diretório de IA em português. Desde startups brasileiras até ferramentas globais.",
    images: [{ url: "https://siglai.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: "SiglAI", description: "Diretório de IA em português.", images: ["https://siglai.com/og-image.png"] },
  alternates: { canonical: "https://siglai.com" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800;900&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){try{var t=localStorage.getItem('siglai-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();
        `}} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-CS2Y8T915J"></script>
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-CS2Y8T915J');` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": "https://siglai.com#org", "name": "SiglAI", "url": "https://siglai.com", "description": "Diretório de ferramentas IA em português" },
            { "@type": "WebSite", "@id": "https://siglai.com#website", "url": "https://siglai.com", "name": "SiglAI", "inLanguage": "pt", "publisher": { "@id": "https://siglai.com#org" }, "potentialAction": { "@type": "SearchAction", "target": "https://siglai.com/?q={search_term_string}", "query-input": "required name=search_term_string" } },
          ]
        })}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
