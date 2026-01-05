import { Content, EditorContent, EditorTabMenu } from '@/components'
import { twMerge } from 'tailwind-merge'

export const MainContent = ({ className = '', ...props }) => {

  return (
    <Content
      className={twMerge('text-white flex flex-col h-full overflow-hidden', className)}
      style={{height: '100%' }}
      {...props}
    >
      <EditorTabMenu />
      <div className="flex-1 overflow-hidden">
        <EditorContent />
      </div>
    </Content>
  )
}
