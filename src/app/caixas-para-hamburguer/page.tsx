import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getWhatsAppLink } from "@/lib/site";

export const metadata = {
  title: "Caixas para hambúrguer",
  description: "Embalagens para hamburguerias e operações de delivery."
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="subpage">
        <div className="container subpage-inner">
          <Link href="/#produtos" className="back-link"><ArrowLeft size={15} /> Voltar aos produtos</Link>
          <div className="eyebrow"><span className="eyebrow-dot" /> EMBOX CAIXAS</div>
          <h1>Caixas para hambúrguer</h1>
          <p className="subpage-lead">Embalagens para hamburguerias e operações de delivery.</p>
          <p className="subpage-body">Apresente sua marca também na embalagem. Consulte a EmBox sobre modelos, formatos e possibilidades de personalização para seu negócio.</p>
          <div className="subpage-actions">
            <a className="button button-primary" href={getWhatsAppLink("Olá! Gostaria de um orçamento: Caixas para hambúrguer.")}>Consultar opções <ArrowUpRight size={17} /></a>
            <Link className="button button-quiet" href="/#inicio">Voltar ao início</Link>
          </div>
          <div className="subpage-note"><strong>Informação importante:</strong> modelos, medidas, materiais, quantidades mínimas e prazos devem ser confirmados diretamente com a EmBox. Não publicamos especificações sem validação da empresa.</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
