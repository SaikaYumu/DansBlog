@echo off
echo ========================================
echo    Astro博客项目快速启动
echo ========================================
echo.

cd /d "%~dp0"

if not exist "node_modules" (
    echo [步骤1/2] 首次运行，正在安装依赖...
    echo 这可能需要几分钟，请耐心等待...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo [错误] 依赖安装失败！
        echo 可能的原因：
        echo 1. 网络连接问题
        echo 2. Node.js未正确安装
        echo.
        echo 请尝试手动运行: npm install
        pause
        exit /b 1
    )
    echo.
    echo [成功] 依赖安装完成！
    echo.
) else (
    echo [跳过] 依赖已安装
    echo.
)

echo [步骤2/2] 启动开发服务器...
echo.
echo 服务器启动后:
echo - 访问: http://localhost:4321
echo - 按 Ctrl+C 停止服务器
echo.
echo ========================================
echo.

npm run dev
