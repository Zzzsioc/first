"use client"

import { Button } from "@/components/ui/button"
import { Banana, Sparkles, Languages } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t, type Language } from "@/lib/i18n"

export function Header() {
  const { language, setLanguage } = useLanguage()

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "zh" : "en")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Banana className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">{t("header.logo", language)}</span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a href="#editor" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("header.editor", language)}
          </a>
          <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("header.features", language)}
          </a>
          <a href="#showcase" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("header.showcase", language)}
          </a>
          <a href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {t("header.faq", language)}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            {language === "en" ? "中文" : "EN"}
          </Button>
          <Button variant="ghost" size="sm" className="hidden md:inline-flex">
            {t("header.signIn", language)}
          </Button>
          <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Sparkles className="h-4 w-4" />
            {t("header.tryPro", language)}
          </Button>
        </div>
      </div>
    </header>
  )
}
