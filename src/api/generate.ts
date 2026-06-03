export interface GenerateResponse {
  success: boolean
  data?: {
    videoUrl: string
    taskId: string
  }
  error?: {
    code: string
    message: string
  }
}

export async function generateVideo(
  image: File,
  prompt: string
): Promise<GenerateResponse> {
  const formData = new FormData()
  formData.append('image', image)
  formData.append('prompt', prompt)

  const response = await fetch('/api/generate', {
    method: 'POST',
    body: formData,
  })

  return response.json()
}
