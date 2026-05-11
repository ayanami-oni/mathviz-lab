@echo off
chcp 65001 >nul 2>&1
echo ========================================
echo   MathViz GitHub Pages 一键部署工具
echo ========================================
echo.

set REPO_NAME=mathviz-lab
set GITHUB_USER=ayanami

echo [1/4] 检查 Git 状态...
git status >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误：当前目录不是 Git 仓库
    echo 请先运行: git init
    pause
    exit /b 1
)
echo ✅ Git 仓库正常
echo.

echo [2/4] 推送代码到 GitHub...
git remote -v | findstr "github.com" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ 远程仓库已配置
) else (
    echo 正在添加远程仓库...
    git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git
)
echo.

echo [3/4] 推送到 main 分支...
git branch -M main
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo ❌ 推送失败！可能的原因：
    echo   1. 仓库不存在 - 请先在 GitHub 创建仓库
    echo   2. 认证失败 - 请检查用户名和 Token
    echo   3. 网络问题 - 请检查网络连接
    echo.
    echo 请手动运行以下命令：
    echo   git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git
    echo   git push -u origin main
    pause
    exit /b 1
)
echo ✅ 推送成功！
echo.

echo ========================================
echo   🎉 部署完成！
echo ========================================
echo.
echo 下一步操作：
echo.
echo 1️⃣ 打开 https://github.com/%GITHUB_USER%/%REPO_NAME%
echo.
echo 2️⃣ 进入 Settings → Pages
echo.
echo 3️⃣ 配置：
echo    Source: Deploy from a branch
echo    Branch: main / (root)
echo    点击 Save
echo.
echo 4️⃣ 等待 1-2 分钟后访问：
echo    🔗 https://%GITHUB_USER%.github.io/%REPO_NAME%/
echo.
pause