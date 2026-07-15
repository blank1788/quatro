"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import React from "react";

function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" disableTransitionOnChange enableSystem {...props}>
      <ThemeHotkey />
      {children}
    </NextThemesProvider>
  );
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

function shouldIgnoreThemeHotkey(event: KeyboardEvent) {
  return (
    event.defaultPrevented ||
    event.repeat ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.key.toLowerCase() !== "d" ||
    isTypingTarget(event.target)
  );
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreThemeHotkey(event)) {
        return;
      }

      const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

      const documentWithTransition = document as DocumentWithViewTransition;

      if (!documentWithTransition.startViewTransition) {
        setTheme(nextTheme);
        return;
      }

      documentWithTransition.startViewTransition(() => {
        setTheme(nextTheme);
      });
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [resolvedTheme, setTheme]);

  return null;
}

export { ThemeProvider };
