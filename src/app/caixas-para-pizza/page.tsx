import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getWhatsAppLink } from "@/lib/site";

export const metadata = {
  title: "Caixas para pizza",
  description: "Embalagens para pizzarias que querem destacar sua marca."
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="subpage">
        <div className="container subpage-inner">
          <Link href="/#produtos" className="back-link"><ArrowLeft size={15} /> Voltar aos produtos</Link>
          <div className="eyebrow"><span className="eyebrow-dot" /> EMBOX CAIXAS</div>
          <h1>Caixas para pizza</h1>
          <p className="subpage-lead">Embalagens para pizzarias que querem destacar sua marca.</p>
          <p className="subpage-body">Conte para a EmBox o tipo de caixa, as dimensões e a personalização que sua pizzaria procura. Nossa equipe poderá orientar sobre as opções disponíveis.</p>
          <div className="subpage-actions">
            <a className="button button-primary" href={getWhatsAppLink("Olá! Gostaria de um orçamento: Caixas para pizza.")}>Consultar opções <ArrowUpRight size={17} /></a>
            <Link className="button button-quiet" href="/#inicio">Voltar ao início</Link>
          </div>
          <div className="subpage-note"><strong>Informação importante:</strong> modelos, medidas, materiais, quantidades mínimas e prazos devem ser confirmados diretamente com a EmBox. Não publicamos especificações sem validação da empresa.</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
