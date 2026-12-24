"use client"

import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react"

import { readStorage, writeStorage } from "@/lib/storage"

type Theme = "light" | "dark"

function readTheme(): Theme {
  const saved = readStorage("theme")
  if (saved === "light" || saved === "dark") return saved
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  // null until mount so SSR and the first client render both show "light" UI.
  const [theme, setTheme] = useState<Theme | null>(null)
  const resolved = theme ?? "light"

  useEffect(() => {
    setTheme(readTheme())
  }, [])

  useEffect(() => {
    if (theme === null) return
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => {
      const next = (current ?? readTheme()) === "dark" ? "light" : "dark"
      writeStorage("theme", next)
      return next
    })
  }

  return createElement(
    ThemeContext.Provider,
    { value: { theme: resolved, toggleTheme } },
    children,
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
