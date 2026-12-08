import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Check, Factory, PackageCheck, Palette,
  Truck, MessageCircle, Instagram, Sparkles, BadgeCheck
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductArtwork from "@/components/ProductArtwork";
import { getWhatsAppLink, site } from "@/lib/site";

const products = [
  { kind: "pizza" as const, number: "01", title: "Caixas para pizza", desc: "Embalagens para pizzarias que querem apresentar sua marca com personalidade.", href: "/caixas-para-pizza/" },
  { kind: "burger" as const, number: "02", title: "Caixas para hambúrguer", desc: "Uma apresentação marcante para hamburguerias e operações de delivery.", href: "/caixas-para-hamburguer/" },
  { kind: "sweets" as const, number: "03", title: "Doces e salgados", desc: "Soluções para valorizar produtos de confeitarias, lanchonetes e eventos.", href: "/caixas-para-doces-e-salgados/" },
  { kind: "cake" as const, number: "04", title: "Caixas para bolos", desc: "Embalagens pensadas para transportar e apresentar bolos e sobremesas.", href: "/caixas-para-bolos/" }
];

const benefits = [
  { icon: Factory, title: "Fabricação própria", text: "Produção acompanhada de perto, com atenção a cada etapa." },
  { icon: Palette, title: "Personalização", text: "Sua embalagem pode comunicar a identidade da sua marca." },
  { icon: PackageCheck, title: "Soluções para negócios", text: "Opções para diferentes segmentos de alimentação." },
  { icon: Truck, title: "Atendimento regional", text: "Base em Euclides da Cunha, na Bahia. Consulte as condições de entrega." }
];

export default function Home() {
  const whatsapp = getWhatsAppLink("Olá! Gostaria de conversar sobre embalagens personalizadas para minha empresa.");
  return (
    <>
      <Header />
      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-grid" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> EMBALAGENS PARA MARCAS QUE QUEREM CRESCER</div>
              <h1>Sua marca merece uma embalagem <em>à altura.</em></h1>
              <p className="hero-lead">Caixas e embalagens que valorizam seus produtos, fortalecem sua identidade e fazem sua marca chegar mais longe.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsapp}>Peça seu orçamento <ArrowUpRight size={18} /></a>
                <Link className="button button-quiet" href="#produtos">Conheça nossos produtos <ArrowRight size={17} /></Link>
              </div>
              <div className="hero-trust">
                <span><Check size={15} /> Fabricação própria</span>
                <span><Check size={15} /> Personalização</span>
                <span><Check size={15} /> Atendimento próximo</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Composição ilustrativa de embalagens EmBox">
              <div className="visual-glow" />
              <div className="hero-card hero-card-back"><span>EMBOX</span><small>IDEIAS QUE EMBALAM</small></div>
              <div className="hero-package">
                <div className="package-lid"><span className="package-logo">EM<span>BOX</span></span><small>FEITO PARA SUA MARCA</small><div className="lid-lines" /></div>
                <div className="package-front"><span>EMBALAGENS</span><b>QUE MARCAM.</b></div>
                <div className="package-side" />
              </div>
              <div className="floating-tag"><Sparkles size={16} /><span>Personalize<br /><b>sua embalagem</b></span></div>
              <div className="visual-caption">EMBOX CAIXAS <span>•</span> EUCLIDES DA CUNHA / BA</div>
            </div>
          </div>
          <div className="hero-bottom container"><span>01 / 04</span><span className="hero-bottom-line" /><span>EMBALAGENS COM IDENTIDADE</span></div>
        </section>

        <section className="intro-strip">
          <div className="container intro-inner">
            <p>Do primeiro olhar à entrega, <strong>a embalagem também faz parte da experiência.</strong></p>
            <span>EMBOX <b>CAIXAS</b></span>
          </div>
        </section>

        <section className="section products-section" id="produtos">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span className="eyebrow-dot" /> NOSSO PORTFÓLIO</div><h2>Embalagens para <em>cada negócio.</em></h2></div>
              <p>Conheça algumas das linhas de produtos da EmBox. Fale com nossa equipe para consultar modelos, personalização e condições.</p>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.number}>
                  <div className="product-card-art"><ProductArtwork kind={product.kind} label={product.title} /><span className="product-number">{product.number}</span></div>
                  <div className="product-card-copy"><h3>{product.title}</h3><p>{product.desc}</p><Link href={product.href} className="text-link">Saiba mais <ArrowUpRight size={16} /></Link></div>
                </article>
              ))}
            </div>
            <div className="products-note"><span className="note-mark">+</span><p>Tem um projeto diferente? <strong>Converse com a EmBox</strong> e apresente sua necessidade.</p><a href={whatsapp}>Falar sobre meu projeto <ArrowUpRight size={15} /></a></div>
          </div>
        </section>

        <section className="about-section" id="sobre">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-photo-placeholder">
                <div className="about-shape shape-one" /><div className="about-shape shape-two" />
                <div className="about-monogram">EM<span>BOX</span></div>
                <div className="about-photo-label"><span>EMBOX CAIXAS</span><b>Embalando boas ideias.</b></div>
              </div>
              <div className="about-stamp"><span>FEITO NA</span><b>BAHIA</b><span>COM PROPÓSITO</span></div>
            </div>
            <div className="about-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> QUEM SOMOS</div>
              <h2>Mais que caixas.<br /><em>Uma extensão da sua marca.</em></h2>
              <p className="about-lead">A EmBox é uma empresa de Euclides da Cunha, Bahia, dedicada à fabricação de caixas e embalagens para negócios que valorizam a apresentação dos seus produtos.</p>
              <p>Acreditamos que uma boa embalagem protege, apresenta e comunica. Por isso, trabalhamos para aproximar a necessidade de cada negócio de uma solução em embalagem.</p>
              <a href={whatsapp} className="button button-dark">Conheça nossas soluções <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="section benefits-section" id="diferenciais">
          <div className="container">
            <div className="section-heading benefits-heading">
              <div><div className="eyebrow"><span className="eyebrow-dot" /> POR QUE EMBOX</div><h2>O cuidado aparece <em>em cada detalhe.</em></h2></div>
              <p>Uma boa embalagem começa entendendo o que seu negócio precisa.</p>
            </div>
            <div className="benefits-grid">
              {benefits.map(({ icon: Icon, title, text }, i) => (
                <div className="benefit-item" key={title}><div className="benefit-icon"><Icon size={23} /></div><span className="benefit-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta-section" id="contato">
          <div className="cta-pattern" />
          <div className="container cta-content">
            <div className="cta-kicker"><BadgeCheck size={17} /> VAMOS CONVERSAR?</div>
            <h2>Vamos criar uma embalagem que <em>leva sua marca mais longe?</em></h2>
            <p>Conte o que você precisa. Nossa equipe pode ajudar a encontrar a solução ideal para o seu negócio.</p>
            <a className="button button-white" href={whatsapp}><MessageCircle size={18} /> Solicitar orçamento pelo WhatsApp <ArrowUpRight size={17} /></a>
            <span className="cta-location">EMBOX CAIXAS <i /> {site.city}</span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
