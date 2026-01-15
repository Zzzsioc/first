import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  baseURL: "https://open.bigmodel.cn/api/paas/v4/",
  apiKey: process.env.ZHIPU_API_KEY,
})

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json()

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 })
    }

    // 使用智谱图片生成模型
    const response = await openai.images.generate({
      model: "glm-image",
      prompt: prompt,
    })

    const imageUrl = response.data[0].url

    return NextResponse.json({ imageUrl })
  } catch (error: any) {
    console.error("Image generation error:", error)

    // 详细的错误信息
    let errorMessage = "Failed to generate image"
    if (error.status === 429) {
      errorMessage = "图片生成模型需要特定套餐权限。请在智谱控制台确认您的套餐支持 cogview-3 图片生成功能。"
    } else if (error.status === 401) {
      errorMessage = "API Key 无效，请检查配置"
    } else if (error.message) {
      errorMessage = error.message
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: error.status || 500 }
    )
  }
}
