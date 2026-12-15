@echo off
echo Building My Music... this takes a few minutes the first time.
call npm install
call npm run dist
echo.
echo Done! Your app is in: dist\MyMusic-win32-x64\MyMusic.exe
pause
