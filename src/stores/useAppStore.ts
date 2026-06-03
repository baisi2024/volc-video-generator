import { create } from 'zustand'

export type GenerationStatus = 'idle' | 'generating' | 'success' | 'error'

interface AppState {
  image: File | null
  imagePreview: string | null
  prompt: string
  status: GenerationStatus
  videoUrl: string | null
  error: string | null

  setImage: (file: File | null) => void
  setPrompt: (prompt: string) => void
  setStatus: (status: GenerationStatus) => void
  setVideoUrl: (url: string | null) => void
  setError: (error: string | null) => void
  reset: () => void
}

const initialState = {
  image: null,
  imagePreview: null,
  prompt: '',
  status: 'idle' as GenerationStatus,
  videoUrl: null,
  error: null,
}

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setImage: (file) => set((state) => ({
    image: file,
    imagePreview: file ? URL.createObjectURL(file) : null,
    status: 'idle',
    videoUrl: null,
    error: null,
  })),

  setPrompt: (prompt) => set({ prompt }),

  setStatus: (status) => set({ status }),

  setVideoUrl: (videoUrl) => set({ videoUrl }),

  setError: (error) => set({ error, status: 'error' }),

  reset: () => set(initialState),
}))
