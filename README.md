# AI 手账创作工具

一个基于 Web 的 AI 驱动手账创作应用，上传照片后由 Azure OpenAI (GPT-4.1-mini) 自动生成精美的手账/剪贴簿布局。纯前端实现，无需后端服务器，浏览器打开即用。

## 功能特性

### 核心功能
- **AI 智能布局** — 集成 Azure OpenAI GPT-4.1-mini，分析照片内容自动生成个性化手账布局
- **照片上传** — 支持拖拽或点击上传，支持 JPG/PNG/GIF 等常见格式，建议每次 2-6 张
- **智能图像分析** — AI 识别场景内容、主题（旅行/日常/回忆）和色彩，图片自动压缩至 50KB 用于分析
- **背景与装饰** — AI 根据照片色调和主题生成协调的背景样式和 emoji 装饰元素
- **自由编辑** — 所有元素支持拖拽移动、旋转、缩放、透明度调整
- **文字编辑** — 生成内容相关的个性化文字，支持直接编辑、字号和颜色调整
- **多页管理** — 支持创建和切换多个手账页面
- **保存与导出** — 单页保存为 JSON、导出为 PNG 图片、整个项目完整备份
- **中英双语** — 内置国际化支持，可切换 English / 简体中文
- **备用方案** — AI 服务不可用时自动切换到本地备用布局

### 设计特色
- 响应式设计，适配桌面和移动端
- 简洁直观的操作界面
- 流畅的交互动画效果

## 快速开始

1. 克隆或下载项目文件
2. 复制配置模板并填入你自己的 Azure OpenAI 凭据：
   ```bash
   cp config.js.template config.js
   ```
   打开 `config.js`，填写 `AZURE_OPENAI_ENDPOINT`、`AZURE_OPENAI_API_KEY` 和 `AZURE_OPENAI_DEPLOYMENT_NAME`
3. 在浏览器中直接打开 `index.html`
4. 上传照片，点击"生成手账"即可

> **注意**：`config.js` 包含你的 API 密钥，已被 `.gitignore` 排除，不会被提交到仓库。

## 使用说明

### 配置 Azure OpenAI（首次使用）

**方式一：编辑配置文件（推荐）**

复制 `config.js.template` 为 `config.js`，填入你的端点、密钥和部署名称即可。

**方式二：通过页面 UI 配置**

1. 点击页面右上角 **"⚙️ AI配置"** 按钮
2. 填入您的配置信息：
   - **Azure OpenAI 端点**：您的资源端点 URL（如 `https://your-resource.openai.azure.com/`）
   - **API 密钥**：您的 Azure OpenAI API 密钥
   - **部署名称**：已部署的 GPT-4.1-mini 模型名称
3. 点击 **"测试连接"** 验证配置
4. 点击 **"保存配置"**（配置保存在浏览器 localStorage 中）

**前提条件**：需要有效的 Azure 订阅、已创建的 Azure OpenAI 资源和已部署的 GPT-4.1-mini 模型。

### 创作流程

1. **上传照片** — 点击选择或拖拽照片到上传区域
2. **生成手账** — 点击"生成手账"，AI 分析照片后自动布局
3. **编辑调整** — 拖拽移动元素、旋转/缩放、编辑文字内容、调整透明度
4. **多页管理** — 使用页面导航切换页面、新增空白页面
5. **保存导出** — 保存为 JSON 或导出为 PNG 图片

### 使用建议

- 选择主题相关的照片效果更好，建议每次 2-6 张
- 先调整照片位置，再编辑文字和装饰
- 善用旋转和透明度功能让布局更自然
- 及时保存重要页面，定期导出备份

## 技术栈

- **HTML5 + CSS3 + Vanilla JavaScript** — 纯前端实现，零框架依赖
- **Azure OpenAI API** — GPT-4.1-mini 模型驱动智能布局
- **Canvas API** — 图片处理与导出
- **localStorage** — 配置和数据持久化
- **自定义 i18n** — 中英双语国际化

## 文件结构

```
├── index.html              # 主页面
├── styles.css              # 样式（含 AI 配置界面样式）
├── script.js               # 核心逻辑（布局引擎、编辑器、AI 调用）
├── config.js.template      # Azure OpenAI 配置模板（复制为 config.js 后填入你的密钥）
├── config.js               # 你的实际配置（.gitignore 已排除，不会提交）
├── ai-service.js           # Azure OpenAI 服务封装
├── i18n.js                 # 国际化配置（EN/中文）
├── demo-data.js            # 演示数据
├── example-ai-response.json# AI 响应格式示例
├── test-layout.html        # 布局测试页
├── test-i18n.html          # 国际化测试页
└── README.md               # 项目说明
```

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可证

MIT License
