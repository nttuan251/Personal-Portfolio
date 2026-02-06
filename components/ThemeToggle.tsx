"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="
        relative
        w-20 h-10
        rounded-full
        bg-[var(--background)]
        transition-colors duration-300
        flex items-center
        px-1
        shadow-[var(--shadow)]
        cursor-pointer
      "
    >
      {/* Circle */}
      <div
        className={`
          w-8 h-8
          rounded-full
          bg-[var(--theme_button)]
          flex items-center justify-center
          transition-all duration-300 hover:opacity-80 active:scale-125
          ${
            isDark
              ? "translate-x-10"
              : "translate-x-0"
          }
        `}
      >
        <img
            src={isDark ? "/moon.svg" : "/sun.svg"}
            alt="theme icon"
            className="w-4 h-4"
        />
      </div>
    </button>
  );
}
