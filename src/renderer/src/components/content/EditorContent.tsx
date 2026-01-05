import React from 'react'
import MDEditor from '@uiw/react-md-editor'
import './EditorColoring.css'
import { useMarkdownEditor } from '@renderer/hooks/useMarkdownEditor'

export const EditorContent = () => {
  const [value, setValue] = React.useState<string>(
    '# Welcome 👋\n```java\npublic void test() {\n  System.out.println("Hello World");\n}\n```'
  )

  const { selectedNote } = useMarkdownEditor()

  if (!selectedNote) return null

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* LEFT SIDE: EDITOR */}
      <div data-color-mode="dark" className="flex-1 h-full">
        <MDEditor
          value={value}
          onChange={(val) => setValue(val || '')}
          height="100%"
          hideToolbar={true}
          preview="edit"
          extraCommands={[]}
          visibleDragbar={false}
          style={{ backgroundColor: 'var(--content-editor-bg)' }}
        />
      </div>

      {/* RIGHT SIDE: PREVIEW */}
      <div
        data-color-mode="dark"
        className="flex-1 bg-preview p-5 h-full overflow-y-auto border-l-4 border-l-preview-border"
      >
        <div className="custom-java-theme">
          <MDEditor.Markdown
            source={value}
            style={{ backgroundColor: 'transparent', whiteSpace: 'pre-wrap' }}
          />
        </div>
      </div>
    </div>
  )
}
