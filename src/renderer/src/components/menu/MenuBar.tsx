import { useEffect, useState } from 'react'
import {
  VscSearch,
  VscLayoutSidebarLeft,
  VscAdd,
  VscChromeMinimize,
  VscChromeMaximize,
  VscChromeRestore,
  VscChromeClose
} from 'react-icons/vsc'

import { DiHeroku } from 'react-icons/di'
import { useAtomValue } from 'jotai'
import { selectedNoteAtom } from '@renderer/store'

export const MenuBar = () => {
  // Window Control Functions
  const [isMaximized, setIsMaximized] = useState(false)

  useEffect(() => {
    window.context.onMaximized((isMaximized: boolean) => {
      setIsMaximized(isMaximized)
    })
  }, [])

  const handleMinimize = () => window.context.minimize()
  const handleMaximize = () => {
    window.context.maximize()
  }
  const handleClose = () => window.context.close()

  // Note title
  const selectedNote = useAtomValue(selectedNoteAtom)

  return (
    <header className="flex items-center justify-between inset-0 h-8 bg-menu border-b border-menu-border text-gray-400 select-none">
      {/* LEFT SECTION: Logo & Menus */}
      <div className="flex items-center h-full no-drag">
        <div className="flex items-center gap-2 px-3">
          <DiHeroku className="text-[#a27ac7] size-4" />
        </div>

        <nav className="flex items-center h-full text-[11px]">
          <button className="px-2 h-full hover:bg-white/10 hover:text-white transition-colors">
            File
          </button>
          <button className="px-2 h-full hover:bg-white/10 hover:text-white transition-colors">
            Edit
          </button>
          <button className="px-2 h-full hover:bg-white/10 hover:text-white transition-colors">
            View
          </button>
        </nav>
      </div>

      {/* MIDDLE SECTION: Drag Area & Title */}
      <div className="flex flex-1 h-full items-center justify-center text-[11px] opacity-60 truncate drag-region cursor-default">
        <span>
          my-notes-app{selectedNote?.noteTitle != undefined ? ' - ' + selectedNote?.noteTitle : ''}
        </span>
      </div>

      {/* RIGHT SECTION: Actions & Window Controls */}
      <div className="flex items-center h-full no-drag">
        {/* Quick Action Icons */}
        <div className="flex items-center gap-1 px-2 border-r border-white/10 mr-1">
          <button
            title="New Note"
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
          >
            <VscAdd size={14} />
          </button>
          <button
            title="Search"
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
          >
            <VscSearch size={14} />
          </button>
          <button
            title="Sidebar"
            className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
          >
            <VscLayoutSidebarLeft size={14} />
          </button>
        </div>

        {/* OS Window Controls */}
        <div className="flex h-full">
          <button
            onClick={handleMinimize}
            className="px-3 h-full flex items-center hover:bg-white/10 transition-colors"
          >
            <VscChromeMinimize size={16} />
          </button>

          <button
            onClick={handleMaximize}
            className="px-3 h-full flex items-center hover:bg-white/10 transition-colors"
          >
            {isMaximized ? <VscChromeRestore size={14} /> : <VscChromeMaximize size={14} />}
          </button>

          <button
            onClick={handleClose}
            className="px-3.5 h-full flex items-center hover:bg-[#e81123] hover:text-white transition-colors"
          >
            <VscChromeClose size={16} />
          </button>
        </div>
      </div>

      {/* Required CSS Styles (Add to your global CSS) */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .drag-region { -webkit-app-region: drag; }
        .no-drag { -webkit-app-region: no-drag; }
      `
        }}
      />
    </header>
  )
}
