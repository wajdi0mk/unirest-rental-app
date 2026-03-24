"use client";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "./ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button
     variant="ghost"
     onClick={() => setTheme(theme === "light" ? "dark" : "light")}
     className="p-2">

      {theme === "light" ? <Moon size={18} /> : <Sun size={18}/>}
    </Button>
  );
}  