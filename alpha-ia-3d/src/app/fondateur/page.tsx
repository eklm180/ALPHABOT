import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { founder } from "@/config/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Le fondateur",
  description: `${founder.name}, fondateur d'ALPHA IA : son parcours, l'histoire du projet et sa vision.`,
};

export default function FondateurPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
                <div className="container-site grid items-center gap-14 lg:grid-cols-[auto_1fr]">
          <Reveal className="relative mx-auto w-64 lg:mx-0 lg:w-80">
                        <Image
              src={founder.photo}
              alt={`Photo de ${founder.name}`}
              width={320}
              height={320}
              priority
              className="relative aspect-square w-full rounded-3xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Le fondateur</p>
            <h1 className="h-display mt-4 text-[clamp(3.5rem,9vw,7.5rem)]">{founder.name}</h1>
            <p className="mt-4 text-lg text-champagne">{founder.role} · {founder.age} ans</p>
            {founder.bio.map((p) => <p key={p} className="lead mt-6 max-w-2xl">{p}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">L&apos;histoire</p>
            <h2 className="h-display mt-4 text-5xl text-white">La naissance d&apos;ALPHA IA</h2>
            {founder.story.map((p) => <p key={p} className="mt-5 text-lg leading-relaxed text-mute">{p}</p>)}
          </Reveal>
          <div className="grid gap-6">
            <Reveal delay={0.1} className="card p-8">
              <p className="eyebrow">Vision</p>
              <p className="mt-4 font-display font-bold tracking-tight text-3xl leading-snug text-white">{founder.vision}</p>
            </Reveal>
            <Reveal delay={0.2} className="card p-8">
              <p className="eyebrow">Objectifs à long terme</p>
              <ol className="mt-5 grid gap-4">
                {founder.goals.map((g, i) => (
                  <li key={g} className="flex gap-4 text-champagne/90">
                    <span className="font-display font-bold tracking-tight text-2xl text-gold-400">{i + 1}</span>
                    <span className="pt-1">{g}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Message aux futurs utilisateurs</p>
            <blockquote className="mt-8 font-display font-bold tracking-tight text-3xl leading-snug text-white sm:text-4xl">
              {founder.message}
            </blockquote>
            <p className="mt-8 text-lg font-semibold text-white">— {founder.name}</p>
            <Link href="/contact" className="btn-gold mt-10">Échanger avec {founder.name}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
