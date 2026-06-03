import express, { type Request, type Response } from 'express'
import multer from 'multer'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })

router.post('/', upload.single('image'), async (req: Request, res: Response) => {
  try {
    const prompt = req.body.prompt

    if (!req.file) {
      res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_IMAGE',
          message: '缺少参考图片',
        },
      })
      return
    }

    if (!prompt) {
      res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_PROMPT',
          message: '缺少视频描述',
        },
      })
      return
    }

    const apiKey = process.env.VOLCENGINE_API_KEY
    const apiEndpoint = process.env.VOLCENGINE_API_ENDPOINT || 'https://visual.volcengineapi.com'

    if (!apiKey) {
      res.status(500).json({
        success: false,
        error: {
          code: 'MISSING_API_KEY',
          message: '未配置火山引擎 API 密钥。请在 .env 文件中设置 VOLCENGINE_API_KEY',
        },
      })
      return
    }

    // 将图片转换为 base64
    const imageBase64 = req.file.buffer.toString('base64')
    const imageData = `data:${req.file.mimetype};base64,${imageBase64}`

    // 构建火山引擎 API 请求
    const response = await fetch(`${apiEndpoint}/?Action=VideoGenerate`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        video_type: 'image_to_video',
        image_url: imageData,
        prompt: prompt,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      res.status(response.status).json({
        success: false,
        error: {
          code: 'API_ERROR',
          message: errorData.message || `API 调用失败: ${response.status}`,
        },
      })
      return
    }

    const data = await response.json()

    res.json({
      success: true,
      data: {
        videoUrl: data.video_url || data.VideoUrl || data.data?.video_url || '',
        taskId: data.task_id || data.TaskId || data.data?.task_id || '',
      },
    })
  } catch (error) {
    console.error('Video generation error:', error)
    res.status(500).json({
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: error instanceof Error ? error.message : '服务器内部错误',
      },
    })
  }
})

export default router
