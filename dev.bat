@echo off
setlocal

echo =====================================
echo       JupiterBrowser Development
echo =====================================
echo.

set "NODE_HOME=%~dp0node-v26.8.1-win-x64\node-v26.8.1-win-x64"

if not exist "%NODE_HOME%\node.exe" (
    echo ERROR: node.exe was not found!
    echo.
    echo Expected:
    echo %NODE_HOME%\node.exe
    echo.
    pause
    exit /b 1
)

set "PATH=%NODE_HOME%;%PATH%"

echo Node version:
node.exe --version

echo.
echo npm version:
call npm.cmd --version

echo.
echo =====================================
echo Development environment is ready!
echo =====================================
echo.
echo You can now use Node and npm.
echo Type "exit" when you want to close this window.
echo.

cmd /k