"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  // The server does not know the theme, so both icons are rendered and CSS
  // shows the right one.
  return (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </Button>
  );
}
