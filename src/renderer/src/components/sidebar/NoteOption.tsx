import { VscTrash } from 'react-icons/vsc'
import { PiFileTextLight } from 'react-icons/pi'
import { cn, formatDateFromMs } from '@/utils'
import { ComponentProps } from 'react'

interface NoteOptionProps extends ComponentProps<'div'> {
  noteTitle: string
  lastEditTime: number
  isActive?: boolean
}

export const NoteOption = ({ noteTitle, lastEditTime, isActive, onClick, className, ...props }: NoteOptionProps) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "group flex items-center gap-3 px-3 py-2 cursor-pointer transition-all duration-200 border-l-2 border-transparent",
        "hover:bg-white/5",
        isActive ? "bg-white/10 border-sidebar-search-bar-border-hover" : "hover:border-white/10",
        className
      )}
      {...props}
    >
      {/* Icon */}
      <div className="shrink-0 w-7 h-7 flex items-center justify-center rounded-md transition-all bg-note-icon-bg text-note-icon-text group-hover:bg-note-icon-hover-bg group-hover:text-note-icon-hover-text">
        <PiFileTextLight size={16} />
      </div>

      {/* Text Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-[12px] font-medium text-gray-300 group-hover:text-white truncate leading-tight">
          {noteTitle || 'Untitled Note'}
        </h4>
        <span className="text-[10px] text-gray-600 group-hover:text-gray-500 block font-normal">
          {formatDateFromMs(lastEditTime)}
        </span>
      </div>

      {/* Delete Button */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          console.log('Delete')
        }}
        className="opacity-0 group-hover:opacity-100 p-1.5 rounded-md text-gray-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
      >
        <VscTrash size={14} />
      </button>
    </div>
  )
}

export default NoteOption