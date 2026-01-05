import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    // electron: ElectronAPI // Keep this if you use the default toolkit helper
    context: {
      minimize: () => void
      maximize: () => void
      close: () => void
      onMaximized: (callback: (isMaximized: boolean) => void) => void
      locale: string
    }
  }
}