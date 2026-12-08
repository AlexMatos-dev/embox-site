import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getWhatsAppLink } from "@/lib/site";

export const metadata = {
  title: "Caixas para doces e salgados",
  description: "Embalagens para confeitarias, lanchonetes e negócios de alimentação."
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="subpage">
        <div className="container subpage-inner">
          <Link href="/#produtos" className="back-link"><ArrowLeft size={15} /> Voltar aos produtos</Link>
          <div className="eyebrow"><span className="eyebrow-dot" /> EMBOX CAIXAS</div>
          <h1>Caixas para doces e salgados</h1>
          <p className="subpage-lead">Embalagens para confeitarias, lanchonetes e negócios de alimentação.</p>
          <p className="subpage-body">Converse com a EmBox sobre a embalagem mais adequada ao seu produto, considerando apresentação, transporte e identidade visual.</p>
          <div className="subpage-actions">
            <a className="button button-primary" href={getWhatsAppLink("Olá! Gostaria de um orçamento: Caixas para doces e salgados.")}>Consultar opções <ArrowUpRight size={17} /></a>
            <Link className="button button-quiet" href="/#inicio">Voltar ao início</Link>
          </div>
          <div className="subpage-note"><strong>Informação importante:</strong> modelos, medidas, materiais, quantidades mínimas e prazos devem ser confirmados diretamente com a EmBox. Não publicamos especificações sem validação da empresa.</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
