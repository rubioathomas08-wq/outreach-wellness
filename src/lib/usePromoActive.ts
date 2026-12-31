"use client";

import { useEffect, useState } from "react";
import { promoActive } from "./promo";

/**
 * False in the server HTML and on first render, so an expired promo is never
 * baked into the static pages. Also flips off in a tab left open past the end.
 */
export function usePromoActive(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const check = () => setActive(promoActive());
    check();
    if (!promoActive()) return;
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, []);

  return active;
}

