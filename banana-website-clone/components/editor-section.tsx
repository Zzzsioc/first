"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Sparkles, ImageIcon, Wand2, Copy, ArrowRight, Loader2 } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { t } from "@/lib/i18n"

export function EditorSection() {
  const { language } = useLanguage()
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setError(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Generation failed")
      }

      const data = await response.json()
      setGeneratedImages([data.imageUrl])
    } catch (err: any) {
      setError(err.message || "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="editor" className="relative py-20">
      <div className="absolute right-10 top-10 text-3xl opacity-10">🍌</div>

      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-foreground">
            {t("editor.badge", language)}
          </Badge>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">{t("editor.title", language)}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {t("editor.description", language)}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {/* Input Panel */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <Wand2 className="h-5 w-5 text-primary" />
                {t("editor.promptEngine", language)}
              </CardTitle>
              <CardDescription>{t("editor.promptEngineDesc", language)}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prompt Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-foreground">{t("editor.mainPrompt", language)}</Label>
                  <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs text-muted-foreground">
                    <Copy className="h-3 w-3" />
                    {t("editor.copy", language)}
                  </Button>
                </div>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={t("editor.placeholder", language)}
                  className="min-h-[120px] resize-none border-border bg-secondary"
                />
              </div>

              {/* Error Display */}
              {error && (
                <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-500">
                  {error}
                </div>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("editor.generating", language)}
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    {t("editor.generate", language)}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <ImageIcon className="h-5 w-5 text-primary" />
                {t("editor.outputGallery", language)}
              </CardTitle>
              <CardDescription>{t("editor.outputDesc", language)}</CardDescription>
            </CardHeader>
            <CardContent>
              {generatedImages.length > 0 ? (
                <div className="grid gap-4">
                  {generatedImages.map((img, i) => (
                    <div key={i} className="overflow-hidden rounded-xl">
                      <img src={img || "/placeholder.svg"} alt={`Generated ${i + 1}`} className="w-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/30 p-8 text-center">
                  <div className="mb-4 rounded-full bg-primary/10 p-4">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{t("editor.readyTitle", language)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t("editor.readyDesc", language)}</p>
                </div>
              )}

              <div className="mt-6 rounded-lg border border-border bg-secondary/30 p-4 text-center">
                <p className="text-sm text-muted-foreground">{t("editor.moreFeatures", language)}</p>
                <Button variant="link" className="mt-1 gap-1 text-primary">
                  {t("editor.visitGenerator", language)} <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
