import { useEffect, useState } from "react"

export type Theme = "dark" | "light"

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try { return localStorage.getItem("me-theme") === "dark" ? "dark" : "light" } catch { return "light" }
  })
  useEffect(() => {
    try { localStorage.setItem("me-theme", theme) } catch { /* private mode */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))] as const
}

export default function ThemeButton({ theme, flip, className = "" }: { theme: Theme; flip: () => void; className?: string }) {
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  return (
    <button className={`theme ${className}`} onClick={flip} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        {theme === "dark"
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.500 17.500 5 19" /></>
          : <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />}
      </svg>
    </button>
  )
}
