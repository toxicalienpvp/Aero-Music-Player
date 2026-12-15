const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('mm', {
  micro: s => ipcRenderer.send('micro', s),
  full: s => ipcRenderer.send('full', s),
  quit: () => ipcRenderer.send('quit'),
  size: scale => ipcRenderer.send('size', scale),
  onState: f => ipcRenderer.on('state', (_, s) => f(s))
});
