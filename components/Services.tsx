import AnimatedSection from "./AnimatedSection";

const SERVICES = [
  {
    number: "01",
    title: "Residential Design",
    body: "From a single room to a complete home, we design environments that quietly express who you are. Spaces that age with grace and grow with you.",
  },
  {
    number: "02",
    title: "Commercial Spaces",
    body: "Offices, hospitality venues, and retail environments built to turn first impressions into lasting ones. We design for the people who inhabit them.",
  },
  {
    number: "03",
    title: "Design Consultation",
    body: "One session. Absolute clarity on what your space needs — and a precise path to get there. No guesswork, no obligation.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 md:py-28 lg:py-44 bg-surface"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        {/* Header */}
        <AnimatedSection className="mb-12 md:mb-20 lg:mb-28">
          <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
            What we do
          </p>
          <h2
            id="services-heading"
            className="font-display font-normal text-ink leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
          >
            Every space
            <br />
            tells a story.
          </h2>
        </AnimatedSection>

        {/* Cards — 1 col mobile, 3 col md+ */}
        <div className="grid sm:grid-cols-3 gap-px bg-ink-line">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.number} delay={i * 0.1}>
              <article className="relative overflow-hidden bg-surface p-8 md:p-10 lg:p-12 h-full flex flex-col gap-5 group hover:bg-bg transition-colors duration-300">
                {/* Accent top rule draws in on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-accent origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <span className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted">
                  {service.number}
                </span>
                <h3 className="font-display font-normal text-ink text-2xl md:text-3xl leading-tight group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-body font-normal text-ink-muted leading-relaxed text-[0.9375rem] md:text-base mt-auto">
                  {service.body}
                </p>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
