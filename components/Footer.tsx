import Button from "./Button";

const LINKS = [
  { label: "Instagram", href: "#" },
  { label: "Houzz", href: "#" },
  { label: "LinkedIn", href: "#" },
];

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-ink-line bg-bg"
      role="contentinfo"
    >
      {/* Main footer */}
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-12 md:py-16 lg:py-20">
        {/* 1 col mobile → 2 col sm → 4 col md */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 lg:gap-12">
          {/* Brand — spans full width on mobile only */}
          <div className="sm:col-span-2 md:col-span-1 max-w-xs">
            <a
              href="#"
              className="font-display text-2xl tracking-[0.15em] uppercase text-ink hover:text-accent transition-colors duration-200 focus-visible:text-accent"
              aria-label="Arya Studio — Home"
            >
              Arya Studio
            </a>
            <p className="mt-3 font-body font-normal text-ink-muted text-sm leading-relaxed">
              Bespoke interior design for those
              <br />
              who know the difference.
            </p>
            <address className="mt-4 not-italic font-body font-normal text-ink-muted text-sm">
              Satellite, Ahmedabad · Gujarat, India
            </address>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            <p className="text-xs font-body font-normal tracking-[0.28em] uppercase text-ink-muted mb-1">
              Navigate
            </p>
            {NAV.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body font-normal text-sm text-ink-muted hover:text-accent transition-colors duration-200 focus-visible:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-body font-normal tracking-[0.28em] uppercase text-ink-muted mb-1">
              Follow
            </p>
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body font-normal text-sm text-ink-muted hover:text-accent transition-colors duration-200 focus-visible:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <p className="text-xs font-body font-normal tracking-[0.28em] uppercase text-ink-muted mb-1">
              Start a project
            </p>
            <Button href="#contact" variant="primary" size="sm" className="self-start">
              Book a Consult
            </Button>
            <a
              href="mailto:hello@aryastudio.in"
              className="text-sm font-body font-normal text-ink-muted hover:text-accent transition-colors duration-200 underline-offset-4 hover:underline focus-visible:text-accent"
            >
              hello@aryastudio.in
            </a>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-ink-line">
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs font-body font-normal text-ink-muted">
            &copy; {year} Arya Studio. All rights reserved.
          </p>
          <p className="text-xs font-body font-normal text-ink-muted">
            Designed to last.
          </p>
        </div>
      </div>
    </footer>
  );
}
