
"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const themes = ["dark", "system", "light"];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeToggle = () => {
    const currentIndex = themes.indexOf(theme ?? 'system');
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };
  
  const getTooltipText = () => {
    const currentIndex = themes.indexOf(theme ?? 'system');
    const nextIndex = (currentIndex + 1) % themes.length;
    const nextTheme = themes[nextIndex];
    return `Switch to ${nextTheme.charAt(0).toUpperCase() + nextTheme.slice(1)} mode`;
  };

  if (!mounted) {
    // Return a placeholder or null until the component is mounted
    // to avoid hydration mismatch with the server.
    return <Button variant="outline" size="icon" disabled={true}><Moon className="h-[1.2rem] w-[1.2rem]" /></Button>;
  }

  return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="outline" size="icon" onClick={handleThemeToggle}>
                    <Sun className={`h-[1.2rem] w-[1.2rem] transition-all ${theme === 'light' ? 'scale-100' : 'scale-0'}`} />
                    <Moon className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${theme === 'dark' ? 'scale-100' : 'scale-0'}`} />
                    <Monitor className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${theme === 'system' ? 'scale-100' : 'scale-0'}`} />
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>{getTooltipText()}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  );
}
