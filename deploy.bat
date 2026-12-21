@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

cd /d "%~dp0"

set "REPO_URL=https://github.com/tramielts9-max/life-game.git"
set "PAGES_URL=https://tramielts9-max.github.io/life-game/"

echo ============================================================
echo   ASCEND OS - QUICK DEPLOY TO GITHUB (life-game)
echo ============================================================
echo.

where git >nul 2>nul
if errorlevel 1 (
    echo [LOI] Khong tim thay Git tren may! Vui long cai Git for Windows truoc.
    pause
    exit /b 1
)

if not exist ".git" (
    echo [1/5] Khoi tao Git repository lan dau...
    git init
    git branch -M main
    git remote add origin %REPO_URL%
) else (
    git remote get-url origin >nul 2>nul
    if errorlevel 1 (
        echo [1/5] Dang gan remote origin...
        git remote add origin %REPO_URL%
    ) else (
        git remote set-url origin %REPO_URL%
    )
)

if exist "package.json" (
    if exist "node_modules" (
        echo [2/5] Dang kiem tra build du an ^(npm run build^)...
        call npm run build
        if errorlevel 1 (
            echo.
            echo [LOI] Build that bai! Da dung push de tranh day ban loi len GitHub.
            pause
            exit /b 1
        )
    )
) else (
    echo [2/5] Chua co package.json - bo qua buoc build.
)

echo.
echo [3/5] Danh sach file thay doi:
git status -s
echo.

set "COMMIT_MSG="
set /p "COMMIT_MSG=Nhap mo ta commit (Enter de dung mac dinh theo ngay gio): "
if "%COMMIT_MSG%"=="" (
    for /f "delims=" %%i in ('powershell -NoProfile -Command "Get-Date -Format \"yyyy-MM-dd HH:mm\""') do set "TS=%%i"
    set "COMMIT_MSG=Update Ascend OS (!TS!)"
)

echo.
echo [4/5] Dang commit thay doi...
git add -A
git diff --cached --quiet
if %errorlevel%==0 (
    echo [THONG BAO] Khong co file nao thay doi de commit.
) else (
    git commit -m "%COMMIT_MSG%"
    if errorlevel 1 (
        echo [LOI] Commit that bai! Kiem tra lai git user.name / user.email.
        pause
        exit /b 1
    )
)

echo.
echo [5/5] Dang push len GitHub (%REPO_URL%)...
git push -u origin main
if errorlevel 1 (
    echo.
    echo [LOI] Push that bai!
    echo - Neu day la lan dau, hay dang nhap tai khoan GitHub tramielts9-max khi cua so dang nhap hien ra.
    echo - Neu tren GitHub da co file san, thu chay: git pull --rebase origin main
    pause
    exit /b 1
)

echo.
echo ============================================================
echo   DEPLOY THANH CONG!
echo   - GitHub Repo : https://github.com/tramielts9-max/life-game
echo   - GitHub Pages: %PAGES_URL%
echo ============================================================
echo.
pause
