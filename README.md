# 视频分析提示词工具

一款基于 B站视频链接，智能生成 AI 提示词的分析工具。通过爬取视频的标题、描述、标签、评论等内容，自动组装成可直接发送给豆包 AI 的专业提示词。

## ✨ 功能特性

- **视频信息爬取**：自动获取 B站视频的标题、描述、标签、UP主信息、播放量、点赞数等数据
- **评论分析**：获取热门评论，了解观众反馈和互动内容
- **智能提示词组装**：根据爬取的内容，自动生成适合 AI 分析的提示词
- **多模板支持**：提供综合分析、文案创作、营销推广、内容总结等多种提示词模板
- **历史记录**：自动保存分析历史，方便快速回顾和复用
- **一键复制**：生成的提示词可一键复制到剪贴板

## 🛠️ 技术栈

- **前端**：React + Vite + Tailwind CSS + Framer Motion
- **后端**：FastAPI + Python + requests
- **设计风格**：黑客风格，深色主题，霓虹色调

## 🚀 快速开始

### 环境要求

- Python 3.8+
- Node.js 16+

### 安装与运行

1. **克隆项目**
```bash
git clone <repository-url>
cd video-analysis-prompt-tool
```

2. **启动后端服务**
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

后端服务将在 `http://localhost:8000` 启动。

3. **启动前端服务**
```bash
cd ..
npm install
npm run dev
```

前端服务将在 `http://localhost:5173` 启动。

## 📖 使用说明

1. 在输入框中粘贴 B站视频链接
2. 选择提示词模板（综合分析、文案创作、营销推广、内容总结）
3. 点击「Analyze」按钮进行分析
4. 等待分析完成后，查看生成的视频信息和提示词
5. 点击「复制提示词」即可一键复制

## 🔌 API 接口

### POST /api/analyze
分析视频链接，生成提示词

**请求参数**：
```json
{
  "url": "https://www.bilibili.com/video/BV1uZ4y1q7cL",
  "template": "default"
}
```

**响应示例**：
```json
{
  "success": true,
  "video_data": {
    "bvid": "BV1uZ4y1q7cL",
    "title": "视频标题",
    "description": "视频描述",
    "up_name": "UP主名称",
    "view_count": 10000,
    "tags": ["标签1", "标签2"],
    "comments": [...]
  },
  "prompt": "生成的提示词内容..."
}
```

### GET /api/templates
获取可用的提示词模板列表

## 📁 项目结构

```
.
├── backend/                # 后端代码
│   ├── venv/               # Python虚拟环境
│   ├── bilibili_scraper.py # B站数据爬取模块
│   ├── prompt_assembler.py # 提示词组装模块
│   ├── main.py             # FastAPI入口文件
│   └── requirements.txt    # Python依赖
├── src/                    # 前端代码
│   ├── components/         # React组件
│   ├── hooks/              # 自定义Hook
│   ├── App.jsx             # 主应用组件
│   ├── main.jsx            # 入口文件
│   └── index.css           # 全局样式
├── public/                 # 静态资源
├── index.html              # HTML模板
├── package.json            # Node.js依赖
├── vite.config.js          # Vite配置
├── tailwind.config.js      # Tailwind CSS配置
└── README.md               # 项目文档
```

## 🎨 设计规范

页面设计严格遵循「页面提示词.txt」中的规范：
- 黑客风格主题，深色背景配霓虹绿/青色
- 打字机效果的标题动画
- 背景视频支持鼠标拖拽进度控制
- 响应式布局，支持移动端

## 📝 更新日志

### v1.0.0
- 初始版本发布
- 支持 B站视频信息爬取
- 支持多种提示词模板
- 实现历史记录功能
- 实现复制到剪贴板功能

## 📄 许可证

MIT License