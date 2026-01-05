import { TabButton } from '@/components'
import { selectedNoteAtom } from '@renderer/store'
import { useAtomValue } from 'jotai'

export const EditorTabMenu = () => {

  const selectedNote = useAtomValue(selectedNoteAtom)
  if (!selectedNote) return null

  return (
    <div className="flex flex-row items-center bg-menu border-b border-menu-border overflow-x-auto overflow-y-hidden whitespace-nowrap">
      <TabButton noteTitle={selectedNote.noteTitle} isActive={true} />
    </div>
  )
}
