# MathViz GitHub Pages 部署脚本
# 使用方法：在 PowerShell 中运行此脚本

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MathViz 数学可视化实验室 - 部署脚本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$REPO_NAME = "mathviz-lab"
$GITHUB_USER = "ayanami"

Write-Host "[1/6] 检查 Git 配置..." -ForegroundColor Yellow
$userName = git config --global user.name
$userEmail = git config --global user.email
Write-Host "  用户名: $userName"
Write-Host "  邮箱: $userEmail"
Write-Host ""

Write-Host "[2/6] 构建生产版本..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "  ❌ 构建失败！" -ForegroundColor Red
    exit 1
}
Write-Host "  ✅ 构建成功！" -ForegroundColor Green
Write-Host ""

Write-Host "[3/6] 初始化 Git 仓库..." -ForegroundColor Yellow
git init
git add .
git commit -m "feat: MathViz 数学可视化实验室完整版

功能特性:
- 微积分基本定理可视化（牛顿-莱布尼茨公式、黎曼和）
- 级数收敛探索（p-级数、几何级数）
- 多元微积分（3D曲面、偏导数、梯度场）
- 曲线曲面积分（格林公式、向量场）
- LearnHub 风格 UI 设计（深色边框、新拟态）
- 完整可访问性支持（WCAG AA 标准）
- 暗色模式支持 + 响应式设计
- GitHub Pages 部署优化"
Write-Host "  ✅ 代码已提交！" -ForegroundColor Green
Write-Host ""

Write-Host ""
Write-Host "========================================" -ForegroundColor Magenta
Write-Host "  ⚠️  需要手动完成的步骤" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Magenta
Write-Host ""
Write-Host "请按以下步骤操作：" -ForegroundColor White
Write-Host ""
Write-Host "1️⃣  在浏览器中打开: https://github.com/new" -ForegroundColor Yellow
Write-Host "2️⃣  Repository name 填入: $REPO_NAME" -ForegroundColor Yellow
Write-Host "3️⃣  选择 Private 或 Public（推荐 Public）" -ForegroundColor Yellow
Write-Host "4️⃣  不要勾选 'Add a README file'" -ForegroundColor Yellow
Write-Host "5️⃣  点击 Create repository" -ForegroundColor Yellow
Write-Host ""
Write-Host "创建完成后，运行以下命令推送代码：" -ForegroundColor White
Write-Host ""
Write-Host "   git remote add origin https://github.com/$GITHUB_USER/$REPO_NAME.git" -ForegroundColor Green
Write-Host "   git branch -M main" -ForegroundColor Green
Write-Host "   git push -u origin main" -ForegroundColor Green
Write-Host ""
Write-Host "6️⃣  启用 GitHub Pages:" -ForegroundColor Yellow
Write-Host "    进入仓库 → Settings → Pages" -ForegroundColor Yellow
Write-Host "    Source 选择: Deploy from a branch" -ForegroundColor Yellow
Write-Host "    Branch 选择: main / (root)" -ForegroundColor Yellow
Write-Host "    点击 Save" -ForegroundColor Yellow
Write-Host ""
Write-Host "7️⃣  等待 1-2 分钟后访问:" -ForegroundColor Yellow
Write-Host "    https://$GITHUB_USER.github.io/$REPO_NAME/" -ForegroundColor Cyan
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  🚀 部署完成后你的网站将上线！" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan