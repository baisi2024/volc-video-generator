import { Sparkles, Loader2 } from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'
import { generateVideo } from '../api/generate'

export function GenerateButton() {
  const { image, prompt, status, setStatus, setVideoUrl, setError } = useAppStore()

  const isDisabled = !image || !prompt || status === 'generating'

  const handleGenerate = async () => {
    if (!image || !prompt) return

    setStatus('generating')
    setError(null)

    try {
      const response = await generateVideo(image, prompt)

      if (response.success && response.data) {
        setVideoUrl(response.data.videoUrl)
        setStatus('success')
      } else {
        setError(response.error?.message || '视频生成失败')
      }
    } catch (err) {
      setError('网络请求失败，请检查网络连接')
    }
  }

  return (
    <button
      onClick={handleGenerate}
      disabled={isDisabled}
      className={`
        w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-300
        ${isDisabled
          ? 'bg-[#1E293B] text-[#94A3B8] cursor-not-allowed'
          : 'bg-gradient-to-r from-[#6366F1] to-[#22D3EE] text-white hover:shadow-lg hover:shadow-[#6366F1]/30 hover:scale-[1.02] active:scale-[0.98]'
        }
      `}
    >
      {status === 'generating' ? (
        <>
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>生成中...</span>
        </>
      ) : (
        <>
          <Sparkles className="w-6 h-6" />
          <span>生成视频</span>
        </>
      )}
    </button>
  )
}
