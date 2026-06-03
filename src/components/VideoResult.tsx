import { Download, AlertCircle, CheckCircle, Video } from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'

export function VideoResult() {
  const { status, videoUrl, error } = useAppStore()

  if (status === 'idle') {
    return (
      <div className="bg-[#1E293B]/30 rounded-2xl p-12 text-center">
        <Video className="w-16 h-16 text-[#94A3B8]/50 mx-auto mb-4" />
        <p className="text-[#94A3B8]">上传图片并输入描述后，点击生成视频</p>
      </div>
    )
  }

  if (status === 'generating') {
    return (
      <div className="bg-[#1E293B]/30 rounded-2xl p-12 text-center">
        <div className="w-16 h-16 border-4 border-[#6366F1]/30 border-t-[#6366F1] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#F8FAFC] font-medium">视频生成中，请稍候...</p>
        <p className="text-[#94A3B8] text-sm mt-2">通常需要30秒到1分钟</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <p className="text-red-400 font-medium mb-2">生成失败</p>
        <p className="text-[#94A3B8]">{error}</p>
      </div>
    )
  }

  if (status === 'success' && videoUrl) {
    return (
      <div className="bg-[#1E293B] rounded-2xl overflow-hidden">
        <div className="bg-green-500/10 border-b border-green-500/20 px-4 py-3 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-green-400 font-medium">视频生成成功</span>
        </div>
        <div className="p-4">
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-full rounded-xl"
          />
          <a
            href={videoUrl}
            download="generated-video.mp4"
            className="mt-4 w-full py-3 bg-gradient-to-r from-[#6366F1] to-[#22D3EE] text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#6366F1]/30 transition-all"
          >
            <Download className="w-5 h-5" />
            下载视频
          </a>
        </div>
      </div>
    )
  }

  return null
}
