import { useAppStore } from '../stores/useAppStore'

const MAX_LENGTH = 2000

export function PromptInput() {
  const { prompt, setPrompt } = useAppStore()

  return (
    <div className="space-y-2">
      <label className="text-[#F8FAFC] font-medium">视频描述</label>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value.slice(0, MAX_LENGTH))}
        placeholder="请输入视频描述..."
        className="w-full h-32 bg-[#1E293B] border border-[#6366F1]/30 focus:border-[#6366F1] rounded-xl px-4 py-3 text-[#F8FAFC] placeholder-[#94A3B8]/50 resize-none outline-none transition-colors"
      />
      <div className="text-right text-sm text-[#94A3B8]">
        {prompt.length} / {MAX_LENGTH}
      </div>
    </div>
  )
}
