const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');
const web = { preload: path.join(__dirname, 'preload.js'), autoplayPolicy: 'no-user-gesture-required', spellcheck: false };
let main = null, mini = null;

function openMain() {
  main = new BrowserWindow({
    width: 1100, height: 800, minWidth: 560, minHeight: 640, title: 'Aero Music Player',
    backgroundColor: '#3ea6f2', autoHideMenuBar: true, webPreferences: web
  });
  main.loadFile('index.html');
  main.on('closed', () => { main = null; app.quit(); });
}

// Mini player: a borderless, see-through, always-on-top window that shows only the iPod.
ipcMain.on('micro', (e, state) => {
  if (mini || !main) return;
  mini = new BrowserWindow({
    width: 340, height: 540, frame: false, transparent: true, hasShadow: false,
    resizable: false, maximizable: false, fullscreenable: false, alwaysOnTop: true,
    title: 'Aero Music Player', webPreferences: web
  });
  mini.loadFile('index.html', { query: { micro: '1' } });
  mini.webContents.once('did-finish-load', () => mini && mini.webContents.send('state', state));
  mini.on('closed', () => { mini = null; if (main && !main.isVisible()) app.quit(); });
  main.hide();
});
ipcMain.on('size', (e, scale) => {
  if (!mini || e.sender !== mini.webContents) return;
  const z = Number(scale);
  if (!Number.isFinite(z)) return;
  const factor = Math.max(0.7, Math.min(1.4, z));
  mini.setSize(Math.round(340 * factor), Math.round(540 * factor));
});
ipcMain.on('full', (e, state) => {
  if (!main) return;
  main.show();
  main.webContents.send('state', state);
  if (mini) mini.destroy();
});
ipcMain.on('quit', () => app.quit());

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  app.setAppUserModelId('com.mymusic.player');
  openMain();
});
app.on('window-all-closed', () => app.quit());
