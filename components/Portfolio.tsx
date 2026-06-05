"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, Plus } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface Project {
  id: number;
  name: string;
  category: string;
  src: string;
  alt: string;
  colSpan: string;
  rowSpan: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    name: "Gulbai Tekra Residence",
    category: "Residential · 4 BHK · Ahmedabad",
    src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&h=1400&fit=crop&q=80",
    alt: "Minimalist living room with warm neutral tones and architectural lighting",
    colSpan: "lg:col-span-2",
    rowSpan: "lg:row-span-2",
  },
  {
    id: 2,
    name: "Paldi Atelier Office",
    category: "Commercial · Workspace · Ahmedabad",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=700&fit=crop&q=80",
    alt: "Contemporary open-plan studio office with natural wood and concrete finishes",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-1",
  },
  {
    id: 3,
    name: "SOBO Penthouse",
    category: "Residential · Penthouse · Mumbai",
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&h=700&fit=crop&q=80",
    alt: "High-ceiling penthouse interior with floor-to-ceiling windows and sculptural furniture",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-1",
  },
  {
    id: 4,
    name: "Mango House Café",
    category: "Hospitality · Café · Ahmedabad",
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=1100&fit=crop&q=80",
    alt: "Warm café interior with terracotta tiles, rattan furniture and lush indoor plants",
    colSpan: "lg:col-span-1",
    rowSpan: "lg:row-span-2",
  },
  {
    id: 5,
    name: "Satellite Living Room",
    category: "Residential · Apartment · Ahmedabad",
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1100&h=700&fit=crop&q=80",
    alt: "Serene contemporary living room with curved sofa, stone side table and linen drapes",
    colSpan: "lg:col-span-2",
    rowSpan: "lg:row-span-1",
  },
  {
    id: 6,
    name: "Vastrapur Pavilion",
    category: "Wellness · Spa · Ahmedabad",
    src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1100&h=700&fit=crop&q=80",
    alt: "Spa pavilion interior with raw plaster walls, low platform seating and ambient candlelight",
    colSpan: "lg:col-span-2",
    rowSpan: "lg:row-span-1",
  },
];

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={`relative overflow-hidden cursor-pointer group h-full w-full`}
      whileHover={reduceMotion ? {} : { scale: 1.015 }}
      transition={{ type: "spring", damping: 22, stiffness: 180 }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View ${project.name} — ${project.category}`}
    >
      <Image
        src={project.src}
        alt={project.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Project info — slides up on hover */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
        <p className="text-xs font-body font-normal tracking-[0.28em] uppercase text-white/70 mb-2">
          {project.category}
        </p>
        <h3 className="font-display font-normal text-white text-2xl leading-tight">
          {project.name}
        </h3>
      </div>

      {/* Plus icon */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-8 h-8 bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Plus size={14} strokeWidth={1.5} className="text-white" />
        </div>
      </div>
    </motion.article>
  );
}

function Lightbox({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} — ${project.category}`}
    >
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", damping: 28, stiffness: 220 }}
        className="relative bg-bg max-w-4xl w-full overflow-hidden shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative w-full aspect-[16/10]">
          <Image
            src={project.src}
            alt={project.alt}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
            priority
          />
        </div>

        {/* Info bar */}
        <div className="px-8 py-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-body font-normal tracking-[0.28em] uppercase text-ink-muted mb-2">
              {project.category}
            </p>
            <h2 className="font-display font-normal text-ink text-3xl md:text-4xl leading-tight">
              {project.name}
            </h2>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="hidden md:inline-block text-sm font-body font-normal tracking-wide text-accent underline-offset-4 hover:underline transition-colors shrink-0"
          >
            Discuss a similar project →
          </a>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close project"
          className="absolute top-4 right-4 w-10 h-10 bg-bg/90 backdrop-blur-sm flex items-center justify-center hover:bg-bg transition-colors focus-visible:outline-2 focus-visible:outline-accent"
        >
          <X size={16} strokeWidth={1.5} className="text-ink" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);

  const open = useCallback((p: Project) => {
    setSelected(p);
    document.body.classList.add("scroll-locked");
  }, []);

  const close = useCallback(() => {
    setSelected(null);
    document.body.classList.remove("scroll-locked");
  }, []);

  return (
    <section
      id="work"
      aria-labelledby="portfolio-heading"
      className="py-16 md:py-28 lg:py-44 bg-bg"
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        {/* Header */}
        <AnimatedSection className="mb-10 md:mb-14 lg:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6">
          <div>
            <p className="text-xs font-body font-normal tracking-[0.3em] uppercase text-ink-muted mb-4">
              Selected Work
            </p>
            <h2
              id="portfolio-heading"
              className="font-display font-normal text-ink leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
            >
              Six projects.
              <br />
              One standard.
            </h2>
          </div>
          <p className="font-body font-normal text-ink-muted text-sm tracking-wide max-w-xs">
            Tap any project to explore it in detail.
          </p>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 auto-rows-[220px] sm:grid-cols-2 sm:auto-rows-[260px] md:auto-rows-[280px] lg:grid-cols-3 lg:auto-rows-[300px] gap-2">
          {PROJECTS.map((project, i) => (
            <AnimatedSection
              key={project.id}
              delay={i * 0.07}
              className={`${project.colSpan} ${project.rowSpan} h-full`}
            >
              <ProjectCard project={project} onClick={() => open(project)} />
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && <Lightbox project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
