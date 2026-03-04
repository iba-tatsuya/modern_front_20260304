"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const steps = [
  { id: "1-why", title: "なぜUIライブラリ？" },
  { id: "2-handson", title: "使ってみよう" },
  { id: "3-own", title: "コードが自分のもの" },
  { id: "4-behavior", title: "振る舞いの自動化" },
  { id: "5-ai", title: "なぜ今shadcn/uiか" },
  { id: "6-dashboard", title: "まとめ" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r bg-muted/30 p-4 flex flex-col gap-4 shrink-0">
      <Link href="/" className="text-lg font-bold hover:text-primary">
        shadcn/ui Demo
      </Link>

      <nav className="flex flex-col gap-1">
        {steps.map((step, i) => {
          const href = `/step/${step.id}`
          const isActive = pathname === href
          return (
            <Link
              key={step.id}
              href={href}
              className={cn(
                "px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              )}
            >
              <span className="font-medium">{i + 1}.</span>
              <span className="ml-2">{step.title}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto">
        <ThemeToggle />
      </div>
    </aside>
  )
}
