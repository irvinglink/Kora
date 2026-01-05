import { notesInfoAtom, selectedNoteIndexAtom } from "@renderer/store"
import { useAtom } from "jotai"


export const useNotesList = ({onSelect}: {onSelect?: () => void}) => {
    const [notes] = useAtom(notesInfoAtom)

    const[selectedNoteIndex, setSelectedNoteIndex] = useAtom(selectedNoteIndexAtom)

    const handleNoteSelect = (index: number) => async () => {
        setSelectedNoteIndex(index)
        if (onSelect) onSelect()
    }

    return { notes, selectedNoteIndex, handleNoteSelect }
}
