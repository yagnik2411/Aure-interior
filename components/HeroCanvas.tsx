"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => <StaticHeroPlaceholder />,
});

function StaticHeroPlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center" aria-hidden="true">
      <div className="relative flex items-center justify-center w-full h-full max-w-sm max-h-sm">
        {/* Nested architectural frames as SVG */}
        <svg
          viewBox="0 0 320 400"
          fill="none"
          className="w-full h-full max-w-70 opacity-40 text-ink"
          aria-hidden="true"
        >
          <rect x="10" y="10" width="300" height="380" stroke="currentColor" strokeWidth="1" />
          <rect x="36" y="46" width="248" height="308" stroke="currentColor" strokeWidth="1" />
          <rect x="62" y="82" width="196" height="236" strokeWidth="1.5" style={{ stroke: "var(--accent)" }} />
          <rect x="88" y="118" width="144" height="164" stroke="currentColor" strokeWidth="1" />
          <rect x="114" y="154" width="92" height="92" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}

export default function HeroCanvas() {
  const [show3D, setShow3D] = useState(false);

  useEffect(() => {
    // Show the 3D Canvas on every non-mobile screen, regardless of
    // prefers-reduced-motion. The scene itself respects reduced-motion by
    // disabling rotation — but a static 3D object is always better than a
    // flat SVG placeholder on desktop.
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!isMobile) setShow3D(true);
  }, []);

  return (
    <div className="w-full h-full">
      {show3D ? <Hero3D /> : <StaticHeroPlaceholder />}
    </div>
  );
}
