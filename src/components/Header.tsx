"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { getWhatsAppLink } from "@/lib/site";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Produtos", href: "#produtos" },
  { label: "A EmBox", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="#inicio" className="brand" aria-label="EmBox Caixas - início">
          <span className="brand-mark"><span>EM</span><b>BOX</b></span>
          <span className="brand-caption">CAIXAS E EMBALAGENS</span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <a className="header-cta" href={getWhatsAppLink("Olá! Gostaria de solicitar um orçamento com a EmBox.")}>
          Solicitar orçamento <ArrowUpRight size={16} />
        </a>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Navegação móvel">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a href={getWhatsAppLink("Olá! Gostaria de solicitar um orçamento com a EmBox.")}>Solicitar orçamento</a>
        </nav>
      )}
    </header>
  );
}
