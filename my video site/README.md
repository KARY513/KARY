# 🎬 NextFolio - 视频解析 & GitHub 项目展示

一个基于 Cloudflare Pages 的全栈 Web 应用，支持 YouTube/Bilibili 视频解析和 GitHub 项目自动展示。

## ✨ 功能特性

- 🎥 **视频解析**: 支持 YouTube 和 Bilibili 多种链接格式
- 📂 **GitHub 集成**: 自动拉取并展示 GitHub 项目
- 🌐 **多语言支持**: 中文/英文切换
- 🎨 **现代化 UI**: 响应式设计，支持移动端
- ⚡ **无服务器**: 基于 Cloudflare Functions，零运维
- 🔒 **安全**: 环境变量管理敏感信息

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <你的仓库地址>
cd nextfolio
```

### 2. 本地开发

安装 Wrangler CLI（Cloudflare 官方工具）:

```bash
npm install -g wrangler
```

登录 Cloudflare:

```bash
wrangler login
```

本地运行:

```bash
wrangler pages dev .
```

访问 `http://localhost:8788` 查看效果。

### 3. 配置环境变量

在项目根目录创建 `.dev.vars` 文件（本地开发用）:

```
GITHUB_TOKEN=你的GitHub个人访问令牌
GITHUB_USERNAME=你的GitHub用户名
```

**获取 GitHub Token:**
1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `public_repo` 权限
4. 生成并复制 token

## 📦 部署到 Cloudflare Pages

### 方法一：通过 Git 自动部署（推荐）

1. 将代码推送到 GitHub/GitLab
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. 进入 "Workers & Pages" > "Create application" > "Pages"
4. 连接你的 Git 仓库
5. 配置构建设置:
   - **构建命令**: 留空
   - **构建输出目录**: `/`
6. 点击 "Save and Deploy"

### 方法二：命令行部署

```bash
wrangler pages deploy . --project-name=nextfolio
```

### 配置生产环境变量

部署后，在 Cloudflare Dashboard 中:

1. 进入你的 Pages 项目
2. 点击 "Settings" > "Environment variables"
3. 添加以下变量:
   - `GITHUB_TOKEN`: 你的 GitHub token
   - `GITHUB_USERNAME`: 你的 GitHub 用户名
4. 保存后重新部署

## 🛠️ 技术栈

- **前端**: HTML5 + CSS3 + Vanilla JavaScript
- **后端**: Cloudflare Functions (Serverless)
- **API**: 
  - GitHub REST API v3
  - YouTube/Bilibili 嵌入式播放器
- **部署**: Cloudflare Pages
- **CDN**: Cloudflare 全球网络

## 📁 项目结构

```
nextfolio/
├── index.html                    # 主页面
├── functions/                    # Cloudflare Functions
│   └── api/
│       ├── parse-video.js       # 视频解析 API
│       └── github-projects.js   # GitHub 项目 API
├── wrangler.toml                # Cloudflare 配置
└── README.md                    # 项目文档
```

## 🔧 API 文档

### 视频解析 API

**端点**: `/api/parse-video`

**参数**:
- `url` (必需): 视频链接

**支持格式**:
- YouTube: 
  - `https://www.youtube.com/watch?v=VIDEO_ID`
  - `https://youtu.be/VIDEO_ID`
  - `https://www.youtube.com/embed/VIDEO_ID`
- Bilibili:
  - `https://www.bilibili.com/video/BV1xx411c7XZ`
  - `https://www.bilibili.com/video/av170001`

**响应示例**:
```json
{
  "platform": "youtube",
  "videoId": "dQw4w9WgXcQ",
  "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
  "originalUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GitHub 项目 API

**端点**: `/api/github-projects`

**参数**:
- `sort` (可选): `updated`, `created`, `pushed`, `full_name` (默认: `updated`)
- `per_page` (可选): 1-30 (默认: 10)
- `type` (可选): `owner`, `public`, `all` (默认: `owner`)

**响应示例**:
```json
{
  "success": true,
  "count": 10,
  "username": "your-username",
  "data": [
    {
      "id": 123456,
      "name": "awesome-project",
      "description": "An awesome project",
      "html_url": "https://github.com/user/awesome-project",
      "stargazers_count": 100,
      "forks_count": 20,
      "language": "JavaScript",
      "topics": ["web", "api"],
      "license": "MIT"
    }
  ]
}
```

## 🎯 后续优化建议

1. **缓存优化**: 使用 Cloudflare KV 存储缓存数据
2. **视频信息**: 集成 YouTube Data API 获取视频标题、描述等
3. **搜索功能**: 添加项目搜索和筛选
4. **主题切换**: 支持暗色模式
5. **分析统计**: 集成 Cloudflare Web Analytics
6. **更多平台**: 支持 Vimeo、抖音等视频平台

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题，请通过 GitHub Issues 联系。
