HOW TO MAKE THE .EXE (one time)
1. Install Node.js (the "LTS" version) from https://nodejs.org
2. Unzip this folder anywhere, then double-click build.bat
3. When it finishes, open dist\MyMusic-win32-x64\ and right-click MyMusic.exe
   -> "Pin to taskbar" or "Send to > Desktop (create shortcut)".
Keep the whole MyMusic-win32-x64 folder together (the .exe needs the files next to it).

MINI PLAYER: click the small ⧉ button at the top right of the app. Drag the iPod anywhere;
hover it and use the corner buttons to go back (⤢) or quit (✕).

To just try it without building: double-click index.html (the mini player then
shrinks the page to the iPod instead of making a borderless window).


BUILD ON GITHUB (Windows EXE)
=============================

1. Create a GitHub repository and upload the contents of this project folder.
2. Include the .github/workflows/build-windows.yml file.
3. Open the repository's Actions tab.
4. Select "Build MyMusic for Windows".
5. Click "Run workflow".
6. When the run succeeds, open it and download the "MyMusic-win32-x64"
   artifact from the Artifacts section.
7. Extract the downloaded ZIP and keep the whole folder together.
8. Run MyMusic.exe.

The artifact is retained for 14 days.
