import AnimatedSection from "./AnimatedSection";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import Button from "./Button";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-28 lg:py-44 bg-bg"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-28 items-start">
          {/* Left — copy + CTAs */}
          <AnimatedSection>
            <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
              Get in touch
            </p>
            <h2
              id="contact-heading"
              className="font-display font-normal text-ink leading-[1.05] mb-6 md:mb-8"
              style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
            >
              Let&rsquo;s talk
              <br />
              about your space.
            </h2>
            <p className="font-body font-normal text-ink-muted leading-relaxed mb-8 md:mb-12 max-w-sm text-[0.9375rem] md:text-base">
              Every project starts with a conversation. Tell us what you&rsquo;re
              imagining — or what you haven&rsquo;t been able to put into words
              yet. We&rsquo;ll help from there.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col gap-4 max-w-xs">
              <Button
                href="https://wa.me/919876543210?text=Hello%2C%20I%27d%20love%20to%20discuss%20an%20interior%20design%20project."
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                aria-label="Chat with us on WhatsApp"
                className="w-full justify-start"
                icon={<MessageCircle size={18} strokeWidth={1.75} />}
              >
                Start on WhatsApp
              </Button>

              <Button
                href="tel:+917926300000"
                variant="outline"
                aria-label="Call Arya Studio"
                className="w-full justify-start"
                icon={<Phone size={18} strokeWidth={1.75} />}
              >
                +91 79 2630 0000
              </Button>
            </div>

            {/* Address */}
            <address className="mt-12 not-italic flex items-start gap-3 text-ink-muted text-sm font-body font-normal leading-relaxed">
              <MapPin
                size={16}
                strokeWidth={1.5}
                className="flex-shrink-0 mt-0.5 text-accent"
              />
              <span>
                Anandnagar Road, Satellite
                <br />
                Ahmedabad, Gujarat 380015
                <br />
                India
              </span>
            </address>
          </AnimatedSection>

          {/* Right — Real embedded map */}
          <AnimatedSection delay={0.15}>
            <div className="w-full aspect-[4/3] md:aspect-square bg-surface border border-ink-line relative overflow-hidden">
              <iframe
                title="Map showing Arya Studio in Satellite, Ahmedabad"
                src="https://www.google.com/maps?q=Satellite,+Ahmedabad,+Gujarat,+India&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-embed absolute inset-0 h-full w-full border-0"
              />

              {/* View on Maps link — chip keeps it legible over the map */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Satellite%2CAhmedabad%2CGujarat"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-10 bg-bg/90 backdrop-blur-sm px-3 py-1.5 text-xs font-body font-normal text-ink-muted hover:text-accent transition-colors underline-offset-4 hover:underline focus-visible:text-accent shadow-card"
                aria-label="Open Arya Studio location in Google Maps"
              >
                Open in Maps →
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
