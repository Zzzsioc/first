"use client"

import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function FAQSection() {
  const { language } = useLanguage()

  const faqs = [
    { questionKey: "faq.q1.question", answerKey: "faq.q1.answer" },
    { questionKey: "faq.q2.question", answerKey: "faq.q2.answer" },
    { questionKey: "faq.q3.question", answerKey: "faq.q3.answer" },
    { questionKey: "faq.q4.question", answerKey: "faq.q4.answer" },
    { questionKey: "faq.q5.question", answerKey: "faq.q5.answer" },
    { questionKey: "faq.q6.question", answerKey: "faq.q6.answer" },
  ]

  return (
    <section id="faq" className="relative py-20">
      <div className="absolute right-1/3 top-10 text-4xl opacity-10">🍌</div>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-foreground">
            {t("faq.badge", language)}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{t("faq.title", language)}</h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-lg border border-border bg-card px-6 data-[state=open]:shadow-lg"
              >
                <AccordionTrigger className="py-4 text-left font-medium text-card-foreground hover:no-underline">
                  {t(faq.questionKey, language)}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-muted-foreground">{t(faq.answerKey, language)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
