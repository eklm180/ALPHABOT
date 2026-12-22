import { Reveal } from "./Reveal";
import { MaskedTitle } from "./fx/MaskedTitle";

type Props = { eyebrow: string; title: string; lead?: React.ReactNode; center?: boolean };

export function SectionHeading({ eyebrow, title, lead, center }: Props) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <MaskedTitle as="h2" inView text={title} className="h-display mt-3 text-[clamp(2.2rem,5vw,4.2rem)]" />
      {lead && <p className="lead mt-5">{lead}</p>}
    </Reveal>
  );
}
