import { Wand2 } from 'lucide-react'
import { ImageUploader } from '../components/ImageUploader'
import { PromptInput } from '../components/PromptInput'
import { GenerateButton } from '../components/GenerateButton'
import { VideoResult } from '../components/VideoResult'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col">
      <header className="border-b border-[#1E293B]">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#22D3EE] flex items-center justify-center">
            <Wand2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-[#F8FAFC] font-bold text-lg">火山引擎视频生成</h1>
            <p className="text-[#94A3B8] text-sm">输入参考图和提示词，生成AI视频</p>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10">
        <div className="max-w-3xl mx-auto px-6 space-y-6">
          <section className="space-y-2">
            <h2 className="text-[#F8FAFC] font-semibold">上传参考图</h2>
            <ImageUploader />
          </section>

          <section>
            <PromptInput />
          </section>

          <section>
            <GenerateButton />
          </section>

          <section>
            <VideoResult />
          </section>
        </div>
      </main>

      <footer className="border-t border-[#1E293B] py-6 text-center">
        <p className="text-[#94A3B8] text-sm">
          由火山引擎提供技术支持
        </p>
      </footer>
    </div>
  )
}
