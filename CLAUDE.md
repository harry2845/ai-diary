# CLAUDE.md — 开发指南

本文件供 AI 助手和开发者参考，包含项目的技术实现细节和开发约定。

## 项目概览

AI 手账创作工具 — 纯前端 Web 应用，通过 Azure OpenAI GPT-4.1-mini 分析用户上传的照片，自动生成手账布局。无需构建工具、无后端依赖，浏览器直接打开 `index.html` 即可运行。

## 架构

```
index.html          入口，加载所有 JS/CSS
  ├── config.js     AI_CONFIG 全局对象 + 配置 UI（modal）
  ├── i18n.js       I18N_CONFIG + i18n 单例，localStorage 持久化语言选择
  ├── ai-service.js AzureOpenAIService 类，封装 API 调用
  ├── demo-data.js  DEMO_LAYOUTS 演示数据
  ├── script.js     主逻辑：上传、布局引擎、Canvas 编辑器、导出
  └── styles.css    全部样式
```

所有 JS 文件通过 `<script>` 标签在 `index.html` 中按序加载，无模块打包。

## 核心模块说明

### config.js — 配置管理
- `AI_CONFIG` 全局对象存储 Azure OpenAI 端点、密钥、部署名、API 版本等
- 初始化时从 `localStorage('azureOpenAIConfig')` 恢复用户配置
- 提供配置 modal UI（测试连接 + 保存）
- **注意**：文件中有硬编码的默认 API 密钥，不应提交到公开仓库

### ai-service.js — AI 服务
- `AzureOpenAIService` 类
- `compressImage(file, targetSize)` — 将图片压缩到 ~50KB 的 base64，用于发送给 AI
- `analyzePhotosAndGenerateLayout(photos, canvasWidth, canvasHeight)` — 核心方法：
  1. 压缩图片 → base64
  2. 构建 system prompt（描述手账布局 JSON 格式要求）
  3. 发送图片 + prompt 给 GPT-4.1-mini
  4. 解析返回的 JSON 布局数据
- 返回格式见 `example-ai-response.json`

### script.js — 主逻辑（~2000 行）
- **照片上传**：拖拽 + 文件选择，FileReader 读取 dataURL
- **布局引擎**：接收 AI 返回的 JSON，渲染到 canvas 区域
- **Canvas 编辑器**：
  - 元素类型：photo / text / decoration（emoji）
  - 拖拽移动（mousedown/mousemove/mouseup）
  - 选中元素显示控制面板（旋转、缩放滑块、透明度、删除）
  - 文字直接 contentEditable 编辑
- **多页管理**：pages 数组，每页独立元素列表
- **导出**：Canvas API 渲染所有元素后 toDataURL 导出 PNG；JSON 序列化保存

### i18n.js — 国际化
- 支持 `en` 和 `zh-CN`
- `i18n.t(key)` 翻译函数
- `data-i18n` 属性自动翻译 DOM 元素
- 语言选择持久化到 `localStorage('app_language')`

### demo-data.js — 演示数据
- `DEMO_LAYOUTS` 包含多个预设布局方案
- 用于 AI 不可用时的备用布局

## 关键设计决策

1. **纯前端无后端** — 降低部署复杂度，用户开箱即用
2. **API 密钥存客户端** — 由用户自行配置，存在 localStorage。config.js 中的硬编码密钥仅为默认值/开发用途
3. **图片压缩后发送** — 50KB 目标，在保持可辨识度的前提下节省 token
4. **无框架** — 零依赖，Vanilla JS 实现所有交互
5. **备用布局机制** — AI 调用失败时使用 demo-data.js 中的预设方案

## 开发注意事项

- 修改 JS 后直接刷新浏览器即可，无需构建步骤
- config.js 中包含敏感的 API 密钥，**不要提交到公开仓库**
- 测试文件（test-layout.html、test-i18n.html）用于开发调试，不是生产文件
- 添加新的 UI 文本时需同时更新 i18n.js 中 `en` 和 `zh-CN` 的翻译
- script.js 较大（~2000 行），未来可考虑按功能拆分模块
