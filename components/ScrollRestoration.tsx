"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    const scrollKey = `scroll-${pathname}`;
    const visitedKey = `visited-${pathname}`;

    const hasVisited = sessionStorage.getItem(visitedKey);

    // Nếu chưa từng vào route này → về top
    if (!hasVisited) {
      window.scrollTo(0, 0);
      sessionStorage.setItem(visitedKey, "true");
    } else {
      // Nếu đã từng → restore
      const saved = sessionStorage.getItem(scrollKey);

      if (saved) {
        requestAnimationFrame(() => {
          window.scrollTo(0, Number(saved));
        });
      }
    }

    // Save scroll
    const saveScroll = () => {
      sessionStorage.setItem(
        scrollKey,
        window.scrollY.toString()
      );
    };

    window.addEventListener("pagehide", saveScroll);

    return () => {
      saveScroll();
      window.removeEventListener("pagehide", saveScroll);
    };
  }, [pathname]);

  return null;
}
