import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/* Background colors for each theme — used in multiple places */
const BG = { dark: "#0c0c0c", light: "#f9f7f4" } as const;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("re-theme") as Theme;
      if (stored === "light" || stored === "dark") return stored;
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;

    /* FIX: Set the class for CSS rules */
    root.classList.remove("dark", "light");
    root.classList.add(theme);

    /* FIX: Set inline background on <html> so there is
       absolutely zero gap/flash between the browser painting
       the page and our CSS loading. This is critical on
       mobile Chrome where the browser paints the <html>
       background before any CSS is parsed. */
    root.style.backgroundColor = BG[theme];

    /* FIX: Update <meta name="theme-color"> so the mobile
       browser chrome (address bar) matches our theme. This
       also prevents the visible "white strip" at the very
       top edge of mobile browsers. */
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", BG[theme]);
    }

    localStorage.setItem("re-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((p) => (p === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === "dark", toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
