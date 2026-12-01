import Script from "next/script";
import { BODY_HTML } from "./body";

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
      {/* Configuração (CHECKOUT_URL, imagens, PRECO, pixel) fica em public/app.js */}
      <Script src="/app.js" strategy="afterInteractive" />
    </>
  );
}
