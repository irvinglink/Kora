import { useState } from 'react'
import { PiCaretRightBold, PiFolderFill, PiFolderOpenFill } from 'react-icons/pi'
import { cn } from '@/utils'

interface SidebarFolderItemProps {
  name: string
  depth: number
  children?: React.ReactNode
}

export const SidebarFolderItem = ({ name, depth, children }: SidebarFolderItemProps) => {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="flex flex-col">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 py-2 px-4 w-full text-left transition-colors group hover:bg-white/5"
        style={{ paddingLeft: `${depth * 12 + 16}px` }}
      >
        <PiCaretRightBold 
          size={10} 
          className={cn(
            "text-gray-500 transition-transform duration-200", 
            isOpen && "rotate-90"
          )} 
        />
        {isOpen ? (
          <PiFolderOpenFill size={18} className="text-sidebar-search-bar-border-hover" />
        ) : (
          <PiFolderFill size={18} className="text-gray-500" />
        )}
        <span className="text-sm font-medium text-gray-300 group-hover:text-white truncate">
          {name}
        </span>
      </button>

      {/* The Cascade Container */}
      {isOpen && (
        <div className="flex flex-col border-l border-white/5 ml-6.25">
          {children}
        </div>
      )}
    </div>
  )
}