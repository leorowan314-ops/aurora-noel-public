@echo off
setlocal
cd /d "%~dp0"
title Aurora Noel
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo 没找到 Node.js，请先安装：https://nodejs.org/
  echo 安装完再双击本文件即可。
  echo.
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo 首次运行，正在安装依赖...
  call npm install
  if errorlevel 1 goto fail
)
if not exist "dist\app.js" (
  echo 正在构建...
  call npm run build
  if errorlevel 1 goto fail
)
echo.
echo 本地地址：http://127.0.0.1:8080
echo 关闭这个窗口就会停止本地服务。
echo.
call npm run serve
goto :eof
:fail
echo.
echo 运行失败，请把上面的报错截图发出来。
pause