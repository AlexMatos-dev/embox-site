import Link from "next/link";
import { Instagram, ArrowUpRight, MapPin } from "lucide-react";
import { site, getWhatsAppLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <Link href="#inicio" className="brand footer-brand">
              <span className="brand-mark"><span>EM</span><b>BOX</b></span>
              <span className="brand-caption">CAIXAS E EMBALAGENS</span>
            </Link>
            <p className="footer-description">Embalagens que levam sua marca mais longe.</p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            <Link href="#produtos">Produtos</Link>
            <Link href="#sobre">Sobre a EmBox</Link>
            <Link href="#diferenciais">Diferenciais</Link>
          </div>
          <div className="footer-links">
            <strong>Fale com a gente</strong>
            <span><MapPin size={15} /> {site.city}</span>
            <a href={site.instagram} target="_blank" rel="noreferrer"><Instagram size={15} /> @emboxcaixas</a>
            <a href={getWhatsAppLink("Olá! Vim pelo site da EmBox.")}>Solicitar orçamento <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} EmBox Caixas. Todos os direitos reservados.</span>
          <span>Feito para destacar a sua marca.</span>
        </div>
      </div>
    </footer>
  );
}
