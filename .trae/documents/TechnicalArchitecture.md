# 火山引擎视频生成工具 - 技术架构文档

## 1. 架构设计

```mermaid
graph LR
    A[用户浏览器] --> B[React前端]
    B --> C[Express.js后端]
    C --> D[火山引擎API]
```

## 2. 技术栈

| 层级 | 技术选型 |
|-----|---------|
| 前端框架 | React@18 + TypeScript |
| 构建工具 | Vite |
| 样式方案 | Tailwind CSS@3 |
| 状态管理 | Zustand |
| 后端框架 | Express@4 |
| 通信协议 | RESTful API |

## 3. 路由定义

| 路由 | 方法 | 描述 |
|-----|------|------|
| / | GET | 首页（视频生成工具） |
| /api/generate | POST | 调用火山引擎视频生成接口 |

## 4. API接口定义

### 4.1 POST /api/generate

**请求格式**：multipart/form-data

**请求参数**：
| 参数名 | 类型 | 必填 | 描述 |
|-------|------|------|------|
| image | File | 是 | 参考图片文件 |
| prompt | string | 是 | 视频描述提示词 |

**成功响应**：
```json
{
  "success": true,
  "data": {
    "videoUrl": "https://...",
    "taskId": "xxx"
  }
}
```

**失败响应**：
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误描述"
  }
}
```

## 5. 项目结构

```
/workspace
├── src/
│   ├── components/
│   │   ├── ImageUploader.tsx      # 图片上传组件
│   │   ├── PromptInput.tsx        # 提示词输入组件
│   │   ├── GenerateButton.tsx     # 生成按钮组件
│   │   ├── VideoResult.tsx        # 视频结果展示组件
│   │   └── App.tsx                # 主应用组件
│   ├── hooks/
│   │   └── useVideoGenerate.ts    # 视频生成逻辑hook
│   ├── stores/
│   │   └── useAppStore.ts         # 全局状态管理
│   ├── api/
│   │   └── generate.ts            # API调用封装
│   └── styles/
│       └── index.css              # 全局样式
├── api/
│   └── index.ts                   # Express后端路由
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 6. 环境变量

| 变量名 | 描述 |
|-------|------|
| VOLCENGINE_API_KEY | 火山引擎API密钥 |
| VOLCENGINE_API_ENDPOINT | API调用端点 |

## 7. 火山引擎API说明

### 7.1 API Endpoint
```
https://visual.volcengineapi.com/?Action=VideoGenerate
```

### 7.2 认证方式
- Access Key ID
- Secret Access Key
- 采用签名认证机制

### 7.3 请求头
```
Authorization: HMAC-SHA256 Credential={AccessKeyId}/{Timestamp}/{Region}
Content-Type: multipart/form-data
```
