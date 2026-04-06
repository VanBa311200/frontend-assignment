"use client";

import { useEffect } from "react";

export function useKeyboardInset() {
  useEffect(() => {
    const root = document.documentElement;

    const setInset = () => {
      const viewport = window.visualViewport;
      if (!viewport) {
        root.style.setProperty("--kb-offset", "0px");
        return;
      }

      const inset = Math.max(
        0,
        window.innerHeight - viewport.height - viewport.offsetTop,
      );

      root.style.setProperty("--kb-offset", `${inset}px`);
    };

    setInset();

    const viewport = window.visualViewport;
    if (viewport) {
      viewport.addEventListener("resize", setInset);
      viewport.addEventListener("scroll", setInset);
    } else {
      window.addEventListener("resize", setInset);
    }

    return () => {
      if (viewport) {
        viewport.removeEventListener("resize", setInset);
        viewport.removeEventListener("scroll", setInset);
      } else {
        window.removeEventListener("resize", setInset);
      }

      root.style.setProperty("--kb-offset", "0px");
    };
  }, []);
}
