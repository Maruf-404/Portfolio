"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Site-wide Lenis smooth scrolling, matching the original Framer site's scroll feel.
// The instance is exposed on window so overlays (modals) can pause/resume page
// scroll — plain `overflow: hidden` on <body> doesn't stop Lenis, which drives
// scrolling itself. (Lenis ships its own `window.lenis` config type, so we use a
// separate `__lenis` slot for the live instance to avoid clashing with it.)
declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function LenisProvider() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  return null;
}
