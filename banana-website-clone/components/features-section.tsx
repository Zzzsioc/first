"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, User, Layers, Zap, Images, Users } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function FeaturesSection() {
  const { language } = useLanguage()

  const features = [
    {
      icon: MessageSquare,
      titleKey: "features.naturalLang.title",
      descKey: "features.naturalLang.desc",
    },
    {
      icon: User,
      titleKey: "features.character.title",
      descKey: "features.character.desc",
    },
    {
      icon: Layers,
      titleKey: "features.scene.title",
      descKey: "features.scene.desc",
    },
    {
      icon: Zap,
      titleKey: "features.oneShot.title",
      descKey: "features.oneShot.desc",
    },
    {
      icon: Images,
      titleKey: "features.multiImage.title",
      descKey: "features.multiImage.desc",
    },
    {
      icon: Users,
      titleKey: "features.ugc.title",
      descKey: "features.ugc.desc",
    },
  ]

  return (
    <section id="features" className="relative bg-secondary/30 py-20">
      <div className="absolute left-1/3 top-20 text-4xl opacity-10">🍌</div>
      <div className="absolute right-1/4 bottom-10 text-3xl opacity-10">🍌</div>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-foreground">
            {t("features.badge", language)}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{t("features.title", language)}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {t("features.description", language)}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="group border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-card-foreground">{t(feature.titleKey, language)}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t(feature.descKey, language)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
