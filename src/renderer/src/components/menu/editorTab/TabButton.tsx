import { formatTitle } from '@/utils'

interface TabButtonProps {
  noteTitle: string
  isActive: boolean
  onClick?: () => void
}

export const TabButton = ({ noteTitle, isActive, onClick }: TabButtonProps) => {

  return (
    <button
      onClick={onClick}
      title={noteTitle}
      className={`
        shrink-0 px-6 py-2 text-sm font-medium transition-all duration-200
        ${
          isActive
            ? 'border-b-2 border-tab-active text-white bg-white/5'
            : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border-b-2 border-transparent'
        }
      `}
    >
      {formatTitle(noteTitle)}
    </button>
  )
}
