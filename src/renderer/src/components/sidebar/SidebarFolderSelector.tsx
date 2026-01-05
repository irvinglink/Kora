import { SidebarFolderItem } from './SidebarFolderItem'
import { NoteOption } from './NoteOption'
import { SidebarMenu } from './SidebarMenu'
import { useNotesList } from '@/hooks/useNotesList'

export const SidebarFolderSelector = () => {
  const { notes, selectedNoteIndex, handleNoteSelect } = useNotesList({})

  const folderData = [
    {
      id: 'folder_1',
      name: 'My Notes',
      type: 'folder',
      children: notes.map((note, index) => ({
        id: note.noteId,
        name: note.noteTitle,
        type: 'note',
        lastEditTime: note.lastEditTime,
        index: index
      }))
    },
    {
      id: 'folder_2',
      name: 'Archive',
      type: 'folder',
      children: []
    }
  ]

  const renderTree = (items: any[], depth = 0) => {
    return items.map((item) => {
      if (item.type === 'folder') {
        return (
          <SidebarFolderItem key={item.id} name={item.name} depth={depth}>
            {item.children.length > 0 ? (
              renderTree(item.children, depth + 1)
            ) : (
              <div
                className="py-2 text-[11px] text-gray-500 italic"
                style={{ paddingLeft: `${(depth + 1) * 12 + 28}px` }}
              >
                Empty
              </div>
            )}
          </SidebarFolderItem>
        )
      }

      return (
        <NoteOption
          key={item.id}
          noteTitle={item.name}
          lastEditTime={item.lastEditTime}
          isActive={selectedNoteIndex === item.index}
          onClick={handleNoteSelect(item.index)}
        />
      )
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="sticky top-0 z-10 bg-sidebar pb-2 px-3">
        <SidebarMenu />
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide mt-2">{renderTree(folderData)}</div>
    </div>
  )
}
