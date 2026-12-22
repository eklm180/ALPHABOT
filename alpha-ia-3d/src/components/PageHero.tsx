import { Reveal } from "./Reveal";
import { MaskedTitle } from "./fx/MaskedTitle";
import { PageVisual } from "./three/PageVisual";
import type { Variant } from "./three/Scene3D";

type Props = {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  /** Objet 3D affiché à droite de l'en-tête. */
  visual?: Variant;
  visualCaption?: string;
  /** Visuel personnalisé (remplace l'objet 3D). */
  art?: React.ReactNode;
};

/** En-tête des pages intérieures, avec un objet 3D optionnel. */
export function PageHero({ eyebrow, title, lead, children, visual, visualCaption, art }: Props) {
  return (
    <section className="pb-16 pt-16 sm:pt-20">
      <div className={`container-site ${visual || art ? "grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div>
          <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
          <MaskedTitle text={title} className="h-display mt-4 max-w-5xl text-[clamp(2.8rem,6.5vw,5.6rem)]" />
          <Reveal delay={0.25}>
            {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
            {children}
          </Reveal>
        </div>
        {(visual || art) && (
          <Reveal delay={0.15} y={30} className="mx-auto w-full max-w-[560px]">
            {art ?? <PageVisual variant={visual!} caption={visualCaption} />}
          </Reveal>
        )}
      </div>
    </section>
  );
}
