"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Zap, ArrowRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function ShowcaseSection() {
  const { language } = useLanguage()

  const showcases = [
    { titleKey: "showcase.item1.title", descKey: "showcase.item1.desc", image: "/majestic-snowy-mountain-landscape.jpg" },
    { titleKey: "showcase.item2.title", descKey: "showcase.item2.desc", image: "/beautiful-zen-garden-with-flowers.jpg" },
    { titleKey: "showcase.item3.title", descKey: "showcase.item3.desc", image: "/tropical-beach-sunset-paradise.jpg" },
    { titleKey: "showcase.item4.title", descKey: "showcase.item4.desc", image: "/images/northern-lights.png" },
  ]

  return (
    <section id="showcase" className="relative py-20">
      <div className="absolute right-20 top-40 text-5xl opacity-10">🍌</div>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-foreground">
            {t("showcase.badge", language)}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{t("showcase.title", language)}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{t("showcase.description", language)}</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {showcases.map((item, i) => (
            <Card
              key={i}
              className="group overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={t(item.titleKey, language)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4">
                  <Badge className="gap-1 bg-primary text-primary-foreground">
                    <Zap className="h-3 w-3" />
                    {t("showcase.speedBadge", language)}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 font-semibold text-card-foreground">{t(item.titleKey, language)}</h3>
                <p className="text-sm text-muted-foreground">{t(item.descKey, language)}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">{t("showcase.cta", language)}</p>
          <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            {t("showcase.button", language)}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
