import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pt-24 text-center">
      <div className="container-site">
        <p className="font-display font-bold tracking-tight text-[8rem] leading-none text-gold">404</p>
        <p className="lead mt-4">Cette page n&apos;existe pas ou a été déplacée.</p>
        <Link href="/" className="btn-gold mt-10">Retour à l&apos;accueil</Link>
      </div>
    </section>
  );
}
