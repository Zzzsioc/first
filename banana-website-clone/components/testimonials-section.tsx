"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function TestimonialsSection() {
  const { language } = useLanguage()

  const testimonials = [
    { nameKey: "testimonials.user1.name", roleKey: "testimonials.user1.role", avatar: "AA", contentKey: "testimonials.user1.content" },
    { nameKey: "testimonials.user2.name", roleKey: "testimonials.user2.role", avatar: "CC", contentKey: "testimonials.user2.content" },
    { nameKey: "testimonials.user3.name", roleKey: "testimonials.user3.role", avatar: "PE", contentKey: "testimonials.user3.content" },
    { nameKey: "testimonials.user4.name", roleKey: "testimonials.user4.role", avatar: "DM", contentKey: "testimonials.user4.content" },
    { nameKey: "testimonials.user5.name", roleKey: "testimonials.user5.role", avatar: "MP", contentKey: "testimonials.user5.content" },
    { nameKey: "testimonials.user6.name", roleKey: "testimonials.user6.role", avatar: "SL", contentKey: "testimonials.user6.content" },
  ]

  return (
    <section className="relative bg-secondary/30 py-20">
      <div className="absolute left-10 bottom-20 text-4xl opacity-10">🍌</div>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-foreground">
            {t("testimonials.badge", language)}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{t("testimonials.title", language)}</h2>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <Card key={i} className="border-border bg-card transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{t(testimonial.contentKey, language)}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage
                      src={`/diverse-group-avatars.png?height=40&width=40&query=avatar ${t(testimonial.nameKey, language)}`}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary">{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-card-foreground">{t(testimonial.nameKey, language)}</p>
                    <p className="text-xs text-muted-foreground">{t(testimonial.roleKey, language)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
