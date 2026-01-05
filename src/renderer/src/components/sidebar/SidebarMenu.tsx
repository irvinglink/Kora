import { PiNotePencil, PiMagnifyingGlass } from 'react-icons/pi'

export const SidebarMenu = () => {
  return (
    <div className="py-4 flex flex-col gap-3 w-full">
      {/* Title & New Note Button*/}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          My Notes
        </span>
        <button 
          title="New Note" 
          className="p-1.5 rounded-md hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
          <PiNotePencil size={18} />
        </button>
      </div>

      {/* Search note bar*/}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <PiMagnifyingGlass 
            size={16} 
            className="text-gray-500" 
          />
        </div>
        
        <input 
          type="text" 
          className="w-full bg-sidebar-search-bar border border-sidebar-search-bar-border rounded-md py-1.5 pl-9 pr-3 outline-none text-sm text-sidebar-search-bar-text placeholder:text-sidebar-search-bar-text-focus 
          focus:border-sidebar-search-bar-border-focus focus:bg-sidebar-search-bar-focus transition-all" 
          placeholder="Search..." 
        />
      </div>
    </div>
  )
}

export default SidebarMenu