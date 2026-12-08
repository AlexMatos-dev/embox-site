import { Package } from "lucide-react";

type Props = { kind: "pizza" | "burger" | "sweets" | "cake"; label: string };

export default function ProductArtwork({ kind, label }: Props) {
  return (
    <div className={`product-art product-art-${kind}`} aria-label={`Ilustração conceitual de ${label}`}>
      <div className="art-orbit" />
      <div className="art-box">
        <div className="art-box-top"><span className="art-logo">EM<span>BOX</span></span><small>{label.toUpperCase()}</small></div>
        <div className="art-box-front"><span className="art-line" /><span className="art-line short" /><span className="art-stamp">EMBOX</span></div>
        <div className="art-box-side" />
      </div>
      <div className="art-note"><Package size={15} /> Embalagem personalizada</div>
    </div>
  );
}
