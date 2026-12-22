import { Reveal } from "./Reveal";
import { MaskedTitle } from "./fx/MaskedTitle";
import { PageVisual } from "./three/PageVisual";
import type { Variant } from "./three/Scene3D";

type Props = { label: string; title: string; lead?: string; action?: React.ReactNode; visual?: Variant; art?: React.ReactNode; flip?: boolean };

/** En-tête de section : libellé, titre, chapeau, action et objet 3D optionnel. */
export function SectionHead({ label, title, lead, action, visual, art, flip }: Props) {
  if (visual || art) {
    return (
      <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <div className={flip ? "lg:order-2" : ""}>
          <Reveal><p className="eyebrow">{label}</p></Reveal>
          <MaskedTitle as="h2" inView text={title} className="h-display mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)]" />
          <Reveal delay={0.1}>
            {lead && <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">{lead}</p>}
            {action && <div className="mt-7">{action}</div>}
          </Reveal>
        </div>
        <Reveal delay={0.15} y={30} className={`mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[460px] ${flip ? "lg:order-1" : ""}`}>
          {art ?? <PageVisual variant={visual!} compact />}
        </Reveal>
      </div>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <Reveal><p className="eyebrow">{label}</p></Reveal>
        <MaskedTitle as="h2" inView text={title} className="h-display mt-4 text-[clamp(2.2rem,5vw,4rem)]" />
      </div>
      <Reveal delay={0.1} className="md:pb-2">
        {lead && <p className="text-lg leading-relaxed text-mute">{lead}</p>}
        {action && <div className="mt-5">{action}</div>}
      </Reveal>
    </div>
  );
}
