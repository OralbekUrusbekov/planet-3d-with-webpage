"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Globe, Menu, X } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"

const translations = {
  kk: {
    home: "Басты бет",
    features: "Мүмкіндіктер",
    simulator: "Симулятор",
    dashboard: "Панель",
    education: "Білім",
  },
  ru: {
    home: "Главная",
    features: "Возможности",
    simulator: "Симулятор",
    dashboard: "Панель",
    education: "Обучение",
  },
  en: {
    home: "Home",
    features: "Features",
    simulator: "Simulator",
    dashboard: "Dashboard",
    education: "Education",
  },
}

export function Header() {
  const { lang, setLang } = useLanguage()
  const t = translations[lang]
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">MR</span>
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Mars Rover
          </span>
        </div>

        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#home" className="nav-link">{t.home}</a>
          <a href="#features" className="nav-link">{t.features}</a>
          <a href="#simulator" className="nav-link">{t.simulator}</a>
          <a href="#dashboard" className="nav-link">{t.dashboard}</a>
          <a href="#education" className="nav-link">{t.education}</a>
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Language */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLang("kk")}>🇰🇿 Қазақша</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLang("ru")}>🇷🇺 Русский</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLang("en")}>🇬🇧 English</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Burger */}
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <nav className="flex flex-col px-4 py-4 gap-4">
            <a href="#home" onClick={() => setOpen(false)}>{t.home}</a>
            <a href="#features" onClick={() => setOpen(false)}>{t.features}</a>
            <a href="#simulator" onClick={() => setOpen(false)}>{t.simulator}</a>
            <a href="#dashboard" onClick={() => setOpen(false)}>{t.dashboard}</a>
            <a href="#education" onClick={() => setOpen(false)}>{t.education}</a>
          </nav>
        </div>
      )}
    </header>
  )
}
