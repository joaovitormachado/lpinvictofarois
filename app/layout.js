import "./globals.css";

export const metadata = {
  title: "Farol Cristal Invicto",
  description: "Aprenda a restaurar faróis com 5 PDFs da Invicto Estética Automotiva, +7 anos de experiência: técnica, materiais, erros, preço, orçamento e clientes. Acesso imediato e 7 dias de garantia.",
  openGraph: {
    type: "website",
    title: "Como chegar a R$ 2.400 por mês restaurando faróis, mesmo começando do zero",
    description: "5 PDFs do diagnóstico à aplicação, mais como cobrar e conseguir clientes. R$ 19,90, acesso imediato.",
    // og:image: adicione uma imagem 1200x630 em public/ e referencie aqui
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0d11",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&family=Chakra+Petch:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
