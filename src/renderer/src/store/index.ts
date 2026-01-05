import { notesMock } from '@/store/mocks'
import { NoteInfo } from '@shared/models'
import { atom } from 'jotai'

export const notesInfoAtom = atom<NoteInfo[]>(notesMock)

export const selectedNoteIndexAtom = atom<number | null>(null)

export const selectedNoteAtom = atom((get) => {
  const notes = get(notesInfoAtom)
  const selectedNoteIndex = get(selectedNoteIndexAtom)

  if (selectedNoteIndex === null) return null

  const selectedNote = notes[selectedNoteIndex]

  const markdownContent =
    `# Welcome 👋 ${selectedNote?.noteTitle ?? 'New Note'}\n` +
    `\`\`\`java\n` +
    `public void test() {\n` +
    `  System.out.println("Hello World");\n` +
    `}\n` +
    `\`\`\``
  return {
    ...selectedNote,
    content: markdownContent
  }
})
