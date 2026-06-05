import Image from "next/image";
import AnimatedSection from "./AnimatedSection";

const STATS = [
  { value: "12", label: "Years" },
  { value: "240+", label: "Projects" },
  { value: "3", label: "Design Awards" },
  { value: "2", label: "Cities · Ahmedabad & Surat" },
];

export default function Studio() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="py-16 md:py-28 lg:py-44 bg-bg"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-14 lg:gap-24 items-center">
          {/* Atelier image */}
          <AnimatedSection>
            <div className="relative w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden border border-ink-line">
              <Image
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1100&h=1400&fit=crop&q=80"
                alt="Arya Studio's atelier — material samples, drawings and swatches on a designer's worktable"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>

          {/* Story + stats */}
          <AnimatedSection delay={0.12}>
            <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
              The Studio
            </p>
            <h2
              id="studio-heading"
              className="font-display font-normal text-ink leading-[1.05] mb-6 md:mb-8"
              style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
            >
              A small studio.
              <br />
              A long view.
            </h2>
            <p className="font-body font-normal text-ink-muted leading-relaxed max-w-md text-[0.9375rem] md:text-base">
              Arya Studio was founded on a single conviction: that a space should
              feel less designed than inevitable. For over a decade we have worked
              quietly across Gujarat — shaping homes, workplaces and retreats with
              equal patience. We take on few projects, and we finish each as if it
              were our own.
            </p>

            {/* Credibility stats */}
            <dl className="mt-10 md:mt-14 grid grid-cols-2 gap-x-8 gap-y-8 sm:gap-y-10 max-w-lg">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span
                      className="block font-display font-normal text-ink leading-none"
                      style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
                    >
                      {stat.value}
                    </span>
                    <span className="mt-2 block text-xs font-body font-normal tracking-[0.22em] uppercase text-ink-muted">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
