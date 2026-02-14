# 📦 部署指南

## 部署到 Cloudflare Pages（推荐）

Cloudflare Pages 提供免费的静态网站托管和 Serverless Functions，非常适合这个项目。

### 为什么选择 Cloudflare Pages？

✅ **完全免费**: 无限带宽和请求
✅ **全球 CDN**: 超快访问速度
✅ **自动 HTTPS**: 免费 SSL 证书
✅ **Serverless**: Functions 自动扩展
✅ **Git 集成**: 推送代码自动部署

---

## 🚀 部署步骤

### 步骤 1: 准备 GitHub 仓库

1. 在 GitHub 创建新仓库
2. 将代码推送到仓库:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/nextfolio.git
git push -u origin main
```

### 步骤 2: 连接 Cloudflare Pages

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 注册/登录账号（免费）
3. 点击左侧 "Workers & Pages"
4. 点击 "Create application"
5. 选择 "Pages" 标签
6. 点击 "Connect to Git"

### 步骤 3: 配置项目

1. **选择仓库**: 授权并选择你的 `nextfolio` 仓库
2. **配置构建**:
   - **项目名称**: `nextfolio` (或自定义)
   - **生产分支**: `main`
   - **构建命令**: 留空（不需要构建）
   - **构建输出目录**: `/`
3. 点击 "Save and Deploy"

### 步骤 4: 配置环境变量

部署完成后:

1. 进入项目设置: "Settings" > "Environment variables"
2. 添加以下变量（Production 和 Preview 都要添加）:

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `GITHUB_TOKEN` | `ghp_xxxxxxxxxxxx` | GitHub 个人访问令牌 |
| `GITHUB_USERNAME` | `你的用户名` | GitHub 用户名 |

3. 保存后，点击 "Deployments" > "Retry deployment"

### 步骤 5: 获取 GitHub Token

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token" > "Generate new token (classic)"
3. 设置:
   - **Note**: `NextFolio API Access`
   - **Expiration**: 选择有效期
   - **Scopes**: 勾选 `public_repo`
4. 点击 "Generate token"
5. **立即复制 token**（只显示一次！）

### 步骤 6: 访问网站

部署成功后，你会得到一个域名:
- `https://nextfolio.pages.dev`
- 或自定义域名

---

## 🔧 本地开发

### 安装 Wrangler CLI

```bash
npm install -g wrangler
```

### 登录 Cloudflare

```bash
wrangler login
```

### 创建本地环境变量

创建 `.dev.vars` 文件:

```
GITHUB_TOKEN=你的token
GITHUB_USERNAME=你的用户名
```

### 启动开发服务器

```bash
wrangler pages dev .
```

访问 `http://localhost:8788`

---

## 🌐 自定义域名（可选）

### 在 Cloudflare Pages 中添加

1. 进入项目 > "Custom domains"
2. 点击 "Set up a custom domain"
3. 输入你的域名（如 `nextfolio.example.com`）
4. 按照提示配置 DNS 记录

### DNS 配置

如果域名在 Cloudflare:
- 自动配置，无需手动操作

如果域名在其他服务商:
- 添加 CNAME 记录: `nextfolio.pages.dev`

---

## 🔄 自动部署

配置完成后，每次推送代码到 GitHub:

```bash
git add .
git commit -m "更新功能"
git push
```

Cloudflare Pages 会自动:
1. 检测到代码变更
2. 开始构建和部署
3. 几秒钟后更新线上版本

---

## 📊 监控和日志

### 查看部署状态

1. Cloudflare Dashboard > 你的项目
2. "Deployments" 标签查看历史记录
3. 点击具体部署查看日志

### 查看 Functions 日志

1. 进入项目 > "Functions"
2. 查看实时日志和错误信息

### 查看分析数据

1. 进入项目 > "Analytics"
2. 查看访问量、请求数等数据

---

## 🐛 常见问题

### Q: GitHub API 返回 403 错误？

**A**: 检查 `GITHUB_TOKEN` 是否正确配置，token 是否有 `public_repo` 权限。

### Q: 视频无法播放？

**A**: 
- YouTube: 检查视频是否允许嵌入
- Bilibili: 某些视频可能有地区限制

### Q: 部署后环境变量不生效？

**A**: 
1. 确认在 Cloudflare Dashboard 中正确添加
2. 重新部署项目
3. 清除浏览器缓存

### Q: 本地开发时 API 报错？

**A**: 确保 `.dev.vars` 文件存在且格式正确。

---

## 🎯 性能优化建议

### 1. 启用缓存

在 Functions 中已配置:
- 视频解析: 缓存 1 小时
- GitHub 项目: 缓存 5 分钟

### 2. 使用 Cloudflare KV（高级）

存储频繁访问的数据:

```javascript
// 在 wrangler.toml 中配置
[[kv_namespaces]]
binding = "CACHE"
id = "your-kv-id"
```

### 3. 图片优化

使用 Cloudflare Images 或 Image Resizing。

---

## 🔐 安全建议

1. ✅ **永远不要**将 token 提交到 Git
2. ✅ 定期更换 GitHub token
3. ✅ 使用最小权限原则（只勾选必要的 scopes）
4. ✅ 启用 GitHub 2FA
5. ✅ 监控 API 使用情况

---

## 📈 扩展功能

### 添加更多视频平台

编辑 `functions/api/parse-video.js`:

```javascript
// 添加 Vimeo 支持
else if (videoUrl.includes('vimeo.com')) {
    platform = 'vimeo';
    const match = videoUrl.match(/vimeo\.com\/(\d+)/);
    videoId = match ? match[1] : '';
    embedUrl = `https://player.vimeo.com/video/${videoId}`;
}
```

### 添加数据库（Cloudflare D1）

1. 创建 D1 数据库
2. 在 `wrangler.toml` 中配置
3. 存储用户收藏、评论等数据

---

## 💡 其他部署选项

虽然推荐 Cloudflare Pages，但也可以部署到:

- **Vercel**: 类似配置，支持 Serverless Functions
- **Netlify**: 需要将 Functions 改为 Netlify Functions 格式
- **GitHub Pages**: 仅静态部署，需要外部 API 服务

---

## 📞 获取帮助

- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)
- [Cloudflare Functions 文档](https://developers.cloudflare.com/pages/platform/functions/)
- [GitHub API 文档](https://docs.github.com/en/rest)

祝部署顺利！🎉
