"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles, Zap, ImageIcon } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function HeroSection() {
  const { language } = useLanguage()

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Banana decorative elements */}
      <div className="absolute -left-20 top-20 h-40 w-40 rotate-45 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-20 bottom-20 h-60 w-60 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute left-1/4 top-1/3 text-6xl opacity-10">🍌</div>
      <div className="absolute right-1/4 bottom-1/4 text-4xl opacity-10">🍌</div>

      <div className="container relative mx-auto px-4 text-center">
        <Badge variant="secondary" className="mb-6 gap-2 border-primary/20 bg-primary/10 px-4 py-2">
          <Zap className="h-3 w-3 text-primary" />
          <span className="text-foreground">{t("hero.badge", language)}</span>
          <ArrowRight className="h-3 w-3" />
        </Badge>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          {t("hero.title", language)}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          {t("hero.description", language)}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 bg-primary px-8 text-primary-foreground hover:bg-primary/90">
            <Sparkles className="h-4 w-4" />
            {t("hero.startEditing", language)}
          </Button>
          <Button size="lg" variant="outline" className="gap-2 border-border px-8 bg-transparent">
            <ImageIcon className="h-4 w-4" />
            {t("hero.viewExamples", language)}
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            {t("hero.oneShot", language)}
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary" />
            {t("hero.multiImage", language)}
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-blue-500" />
            {t("hero.naturalLang", language)}
          </div>
        </div>
      </div>
    </section>
  )
}
