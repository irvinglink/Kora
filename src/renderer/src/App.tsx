import { RootLayout, Sidebar, MenuBar, MainContent, SidebarFolderSelector } from '@/components'

const App = () => {
  return (
    <div
      className="flex flex-col h-screen w-screen overflow-hidden bg-main"
    >
      <MenuBar />
      <RootLayout className="flex flex-1 overflow-hidden">
        <Sidebar className="px-4 bg-sidebar border-r-4 border-sidebar-border text-white h-full overflow-y-auto">
          <SidebarFolderSelector />
        </Sidebar>
        <main className="flex-1 overflow-hidden">
          <MainContent />
        </main>
      </RootLayout>
    </div>
  )
}

export default App
