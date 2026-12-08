import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getWhatsAppLink } from "@/lib/site";

export const metadata = {
  title: "Sobre a EmBox",
  description: "Conheça a EmBox Caixas, empresa de Euclides da Cunha, Bahia."
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="subpage">
        <div className="container subpage-inner">
          <Link href="/#produtos" className="back-link"><ArrowLeft size={15} /> Voltar aos produtos</Link>
          <div className="eyebrow"><span className="eyebrow-dot" /> EMBOX CAIXAS</div>
          <h1>Sobre a EmBox</h1>
          <p className="subpage-lead">Conheça a EmBox Caixas, empresa de Euclides da Cunha, Bahia.</p>
          <p className="subpage-body">A EmBox atua na fabricação de caixas e embalagens para diferentes negócios de alimentação. Esta página será ampliada com a história, estrutura, equipe e trajetória da empresa.</p>
          <div className="subpage-actions">
            <a className="button button-primary" href={getWhatsAppLink("Olá! Gostaria de um orçamento: Sobre a EmBox.")}>Consultar opções <ArrowUpRight size={17} /></a>
            <Link className="button button-quiet" href="/#inicio">Voltar ao início</Link>
          </div>
          <div className="subpage-note"><strong>Informação importante:</strong> modelos, medidas, materiais, quantidades mínimas e prazos devem ser confirmados diretamente com a EmBox. Não publicamos especificações sem validação da empresa.</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
