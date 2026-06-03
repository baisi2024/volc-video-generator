import { useCallback, useRef } from 'react'
import { Upload, X, ImageIcon } from 'lucide-react'
import { useAppStore } from '../stores/useAppStore'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export function ImageUploader() {
  const { image, imagePreview, setImage } = useAppStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      alert('仅支持 JPG、PNG、WebP 格式的图片')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      alert('图片大小不能超过 10MB')
      return
    }
    setImage(file)
  }, [setImage])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleRemove = useCallback(() => {
    setImage(null)
    if (inputRef.current) inputRef.current.value = ''
  }, [setImage])

  if (imagePreview) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-[#1E293B] p-2">
        <img
          src={imagePreview}
          alt="参考图预览"
          className="w-full h-64 object-contain rounded-xl"
        />
        <button
          onClick={handleRemove}
          className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-4 bg-black/50 px-3 py-1 rounded-full">
          <span className="text-sm text-white/80">{image?.name}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
      className="border-2 border-dashed border-[#6366F1]/50 hover:border-[#6366F1] rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 bg-[#1E293B]/30 hover:bg-[#1E293B]/50 group"
    >
      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        style={{ zIndex: 1 }}
      />
      <div className="flex flex-col items-center gap-4 relative z-0">
        <div className="w-16 h-16 rounded-full bg-[#6366F1]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-[#6366F1]" />
        </div>
        <div>
          <p className="text-[#F8FAFC] font-medium mb-1">拖拽图片到此处或点击上传</p>
          <p className="text-[#94A3B8] text-sm">支持 JPG、PNG、WebP，最大 10MB</p>
        </div>
        <div className="flex items-center gap-2 text-[#94A3B8] text-sm">
          <ImageIcon className="w-4 h-4" />
          <span>上传参考图片</span>
        </div>
      </div>
    </div>
  )
}
