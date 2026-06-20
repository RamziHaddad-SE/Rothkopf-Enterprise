import { clients } from "@/lib/data";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function TrustedBy() {
  return (
    <section className="container-px py-16 lg:py-20">
      <Reveal>
        <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-muted">
          Trusted by innovative businesses worldwide
        </p>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <Marquee items={clients} />
      </Reveal>
    </section>
  );
}
