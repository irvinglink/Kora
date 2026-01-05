import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'


export const RootLayout = ({ className, children, ...props } : ComponentProps<'main'>) => {
    return (
        <main className={twMerge('flex flex-row h-screen', className)} {...props}>
            {children}
        </main>
    )
}

export const Sidebar = ({ className, children, ...props }: ComponentProps<'aside'>) => {
  return (
    <aside
      className={twMerge('w-62.5 h-[100vh + 10px] overflow-auto ', className)}
      {...props}
    >
      {children}
    </aside>
  )
}

export const Content = ({ className, children, ref, ...props }: ComponentProps<'div'>) => (
  <div 
    ref={ref} 
    className={twMerge('flex-1', className)} 
    {...props}
  >
    {children}
  </div>
);

Content.displayName = 'Content'
