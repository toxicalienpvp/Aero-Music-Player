const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mm', {
  micro: s => ipcRenderer.send('micro', s),
  full: s => ipcRenderer.send('full', s),
  quit: () => ipcRenderer.send('quit'),
  onState: f => ipcRenderer.on('state', (_, s) => f(s))
});
