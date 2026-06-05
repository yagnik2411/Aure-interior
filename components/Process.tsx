const STEPS = [
  {
    number: "01",
    title: "Discovery",
    body: "We listen before we design. A deep conversation about how you live, what matters to you, and what the space must quietly say.",
  },
  {
    number: "02",
    title: "Concept",
    body: "Mood boards, material palettes, and spatial concepts that bring the vision into focus. This is where the story begins to take form.",
  },
  {
    number: "03",
    title: "Design",
    body: "Technical drawings, 3D visualisations, and every specification your contractor needs. Precision that makes execution effortless.",
  },
  {
    number: "04",
    title: "Reveal",
    body: "Installation day. The moment the space becomes what it was always meant to be — and you wonder how you ever lived without it.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 md:py-28 lg:py-44 bg-bg"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <div className="mb-12 md:mb-16 lg:mb-20">
          <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
            Our Process
          </p>
          <h2
            id="process-heading"
            className="font-display font-normal text-ink leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
          >
            How we work.
          </h2>
        </div>
        {/* 1 col mobile → 2 col sm → 4 col lg */}
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ink-line">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="group relative overflow-hidden bg-bg p-7 md:p-10 flex flex-col gap-4 md:gap-5 transition-colors duration-300 hover:bg-surface"
            >
              {/* Accent top rule draws in on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-accent origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted">
                {step.number}
              </span>
              <h3 className="font-display font-normal text-ink text-2xl md:text-3xl transition-colors duration-300 group-hover:text-accent">
                {step.title}
              </h3>
              <p className="font-body font-normal text-ink-muted leading-relaxed text-[0.9375rem] md:text-base">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
