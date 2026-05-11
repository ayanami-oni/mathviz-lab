# MathViz 数学可视化实验室 - GitHub Pages 部署指南

## 📦 项目已准备就绪！

✅ Git 仓库已初始化  
✅ 代码已提交（包含所有功能）  
✅ Vite 已配置为 GitHub Pages 兼容模式（`base: './'`）  
✅ 生产版本构建成功  

---

## 🚀 快速部署步骤（5分钟完成）

### 第一步：创建 GitHub 仓库

1. 打开浏览器访问：**https://github.com/new**
2. 填写信息：
   - **Repository name**: `mathviz-lab`
   - **Description**: `MathViz 数学可视化实验室 - 工科数学分析沉浸式在线学习空间`
   - **选择 Private 或 Public**（推荐 Public，这样 GitHub Pages 可以免费使用）
   - **❌ 不要勾选** "Add a README file"
   - **❌ 不要勾选** "Add .gitignore"
   - **❌ 不要选择** License
3. 点击 **"Create repository"**

### 第二步：推送代码到 GitHub

在项目目录打开终端（或 PowerShell），运行以下命令：

```bash
git remote add origin https://github.com/ayanami/mathviz-lab.git
git branch -M main
git push -u origin main
```

如果提示输入用户名密码：
- **用户名**: 你的 GitHub 用户名
- **密码**: 使用 Personal Access Token（不是 GitHub 密码）
  - 获取 Token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token
  - 勾选 `repo` 权限即可

### 第三步：启用 GitHub Pages

1. 进入刚创建的仓库页面
2. 点击 **Settings**（设置）
3. 左侧菜单找到 **Pages**
4. 配置如下：
   - **Source**: 选择 `Deploy from a branch`
   - **Branch**: 选择 `main`
   - **Folder**: 选择 `/ (root)`
5. 点击 **Save**

### 第四步：等待部署完成

- GitHub 会自动开始部署（通常需要 1-3 分钟）
- 在 Pages 页面会显示黄色圆点表示正在部署
- 变成绿色对勾后表示部署成功

### 第五步：访问你的网站

部署成功后，访问：
```
https://ayanami.github.io/mathviz-lab/
```

---

## ✨ 网站功能预览

### 📄 包含的页面

| 路由 | 功能 |
|------|------|
| `/` | 首页 - 专题导航、统计卡片、浮动数学符号 |
| `/calculus` | 微积分基本定理 - 牛顿-莱布尼茨公式、黎曼和可视化 |
| `/series` | 级数收敛 - p-级数、几何级数交互演示 |
| `/multivariable` | 多元微积分 - 3D曲面、偏导数、梯度场 |
| `/integrals` | 曲线曲面积分 - 格林公式动画、向量场 |
| `/*` | 404 页面 - 数学主题错误页 |

### 🎨 UI 特性

- ✅ LearnHub 风格深色边框 + 新拟态设计
- ✅ 完整响应式布局（手机/平板/桌面）
- ✅ 暗色模式支持（自动检测系统偏好）
- ✅ WCAG AA 可访问性标准
- ✅ 平滑动画和微交互
- ✅ 返回顶部按钮 + 面包屑导航

### 🔧 技术栈

- React 18 + Vite 5
- Tailwind CSS 3（自定义配置）
- KaTeX（数学公式渲染）
- Lucide React（SVG 图标库）
- Canvas API（交互式可视化）

---

## ⚙️ 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（http://localhost:3000）
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

---

## 🔧 故障排除

### 问题 1：页面空白或样式丢失
- 检查 `vite.config.js` 中的 `base` 是否为 `'./'`
- 确保 GitHub Pages 的 Source 设置为 `main` 分支的 `(root)`

### 问题 2：路由刷新后 404
- 这是 SPA 应用的正常现象
- 需要配置 GitHub Pages 的 404 页面重定向到 index.html
- 或在所有链接中使用 HashRouter 替代 BrowserRouter

### 问题 3：图片或资源加载失败
- 检查资源路径是否使用相对路径（以 `./` 开头）
- 确保所有静态文件都已推送到仓库

### 问题 4：GitHub Actions 构建失败
- 检查 `package.json` 中的依赖是否完整
- 确保 Node.js 版本兼容（推荐 v18+）

---

## 📝 更新网站

修改代码后，运行：

```bash
git add .
git commit -m "描述你的更改"
git push
```

GitHub 会自动重新部署 Pages（约 1-2 分钟）

---

## 🌟 高级配置（可选）

### 自定义域名
1. 在仓库 Settings → Pages → Custom domain 输入你的域名
2. 在 DNS 提供商处添加 CNAME 记录指向 `<username>.github.io`
3. 等待 DNS 生效（最长 48 小时）

### 强制 HTTPS
Settings → Pages → Enforce HTTPS → 开启

### 分析统计
集成 Google Analytics 或 Cloudflare Web Analytics 来追踪访客数据

---

## 📞 需要帮助？

如果遇到问题，请检查：
1. [GitHub Pages 官方文档](https://docs.github.com/en/pages)
2. [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html#github-pages)
3. 项目 Issues 页面提交问题

---

**🎉 部署成功后，你将拥有一个专业的数学可视化学习网站！**