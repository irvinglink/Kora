import { contextBridge, ipcRenderer } from 'electron'

if (!process.contextIsolated) throw new Error('contextIsolated must be available in the BrowserWindow');

try {
  contextBridge.exposeInMainWorld('context', {
    // Expose the window control functions, comes from index.d.ts, then this is send to main/index.ts
    minimize: () => ipcRenderer.send('window-minimize'),
    maximize: () => ipcRenderer.send('window-maximize'),
    close: () => ipcRenderer.send('window-close'),
    onMaximized: (callback: (isMaximized: boolean) => void) => {
      ipcRenderer.on('window-state-changed', (_event, isMaximized) => callback(isMaximized));
    },
    locale: navigator.language
  })
} catch (error) {
  console.log(error)
}