"use client"

import { Banana } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function Footer() {
  const { language } = useLanguage()

  return (
    <footer className="border-t border-border bg-secondary/30 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
              <Banana className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">{t("footer.logo", language)}</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("footer.terms", language)}
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("footer.privacy", language)}
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("footer.contact", language)}
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {t("footer.api", language)}
            </a>
          </nav>

          <p className="text-sm text-muted-foreground">{t("footer.copyright", language)}</p>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground/60">
            {t("footer.disclaimer", language)}
          </p>
        </div>
      </div>
    </footer>
  )
}
