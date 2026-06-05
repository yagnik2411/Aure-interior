import AnimatedSection from "./AnimatedSection";

const TESTIMONIALS = [
  {
    quote:
      "Arya Studio didn't just redesign our home — they redesigned how we feel in it. Every detail was considered before we even thought to ask.",
    name: "Priya Mehta",
    project: "Gulbai Tekra Residence",
    initial: "PM",
  },
  {
    quote:
      "Our office had good bones. After Arya Studio, it became a space our team genuinely wants to come back to every morning.",
    name: "Rahul Desai",
    project: "Paldi Atelier Office",
    initial: "RD",
  },
  {
    quote:
      "The process was as beautiful as the result. Clear, unhurried, and exactly right — in a way I couldn't have specified in advance.",
    name: "Ananya Kapoor",
    project: "SOBO Penthouse",
    initial: "AK",
  },
];

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 md:py-28 lg:py-44 bg-surface"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        {/* Header */}
        <AnimatedSection className="mb-10 md:mb-16 lg:mb-24">
          <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
            What clients say
          </p>
          <h2
            id="testimonials-heading"
            className="font-display font-normal text-ink leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
          >
            Built on trust.
          </h2>
        </AnimatedSection>

        {/* Cards — 1 col mobile, 3 col md+ */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.12}>
              <figure className="bg-bg p-8 md:p-10 lg:p-11 h-full flex flex-col shadow-card border border-card-border">
                {/* Opening quotation mark */}
                <span
                  className="font-display text-6xl text-ink-line leading-none mb-6 select-none"
                  aria-hidden="true"
                >
                  "
                </span>

                <blockquote className="flex-1">
                  <p className="font-body font-normal text-ink leading-[1.75] text-base">
                    {t.quote}
                  </p>
                </blockquote>

                <figcaption className="mt-8 pt-8 border-t border-ink-line flex items-center gap-4">
                  {/* Avatar initials */}
                  <div
                    className="w-9 h-9 bg-ink-line flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <span className="text-xs font-body font-normal tracking-wider text-ink-muted">
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-body font-medium text-ink leading-none mb-1">
                      {t.name}
                    </p>
                    <p className="text-xs font-body font-normal text-ink-muted tracking-wide">
                      {t.project}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
