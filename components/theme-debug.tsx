"use client";

import { useTheme } from "next-themes";

export function ThemeDebug() {
  const { theme, resolvedTheme } = useTheme();

  return (
    <div className="fixed bottom-4 right-4 z-[9999] rounded bg-black/80 px-3 py-1 text-xs text-white dark:bg-white/80 dark:text-black">
      theme: {theme} / resolved: {resolvedTheme}
    </div>
  );
}
