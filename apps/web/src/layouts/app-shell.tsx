"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/use-theme"
import { cn } from "@/lib/utils"
import { TOOLS } from "@/tools/registry"

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  const pathname = usePathname()
  const tool = TOOLS.find(({ path }) => pathname === `/${path}`)
  const shellWidth = tool?.wide ? "max-w-[min(96rem,100%)]" : "max-w-5xl"

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b">
        <div className={cn("mx-auto flex w-full flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3", shellWidth)}>
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <img src="/favicon.svg" alt="" width={16} height={16} className="size-5 shrink-0" />
            Tools Hub
          </Link>
          <nav aria-label="Tools" className="order-last flex w-full flex-wrap gap-1 sm:order-none sm:w-auto">
            {TOOLS.map(({ path, name }) => {
              const href = `/${path}`
              const isActive = pathname === href
              return (
                <Link
                  key={path}
                  href={href}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                    isActive && "bg-accent font-medium text-accent-foreground",
                  )}
                >
                  {name}
                </Link>
              )
            })}
          </nav>
          <Button
            variant="outline"
            size="icon"
            className="ml-auto"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>
        </div>
      </header>

      <main className={cn("mx-auto flex w-full flex-1 flex-col gap-6 px-4 py-8", shellWidth)}>
        {tool && (
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{tool.name}</h1>
            <p className="text-sm text-muted-foreground">{tool.description}</p>
          </div>
        )}
        {children}
      </main>
    </div>
  )
}
