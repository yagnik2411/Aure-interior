"use client";

// Animation stripped — content must always be visible. The opacity-0 initial
// state wasn't being cleared by Motion in this environment, leaving every
// wrapped section permanently invisible. Plain div guarantees visibility.
interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function AnimatedSection({
  children,
  className,
}: AnimatedSectionProps) {
  return <div className={className}>{children}</div>;
}
