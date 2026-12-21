@echo off
setlocal

set "ELECTRON_EXE=%~dp0app\node_modules\electron\dist\electron.exe"
set "APP_DIR=%~dp0app"

if not exist "%ELECTRON_EXE%" (
    echo Jupiter Browser could not find its bundled Electron runtime.
    echo Run npm install from the app folder, then try again.
    pause
    exit /b 1
)

start "Jupiter Browser" "%ELECTRON_EXE%" "%APP_DIR%"
