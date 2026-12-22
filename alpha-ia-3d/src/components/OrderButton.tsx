import Link from "next/link";
import { Arrow } from "./Icons";

/** Bouton de commande : mène à la page de commande, avec l'offre présélectionnée. */
export function OrderButton({ offer, highlight, id }: { offer: string; highlight?: boolean; id?: string }) {
  const cls = `${highlight ? "btn-gold" : "btn-line"} w-full`;
  const key = id ?? offer.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return (
    <Link href={`/commande?offre=${encodeURIComponent(key)}`} className={cls}>
      <span>Commander</span>
      <Arrow />
    </Link>
  );
}
