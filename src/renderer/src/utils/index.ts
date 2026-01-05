import clsx, { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...args: ClassValue[]) => {
  return twMerge(clsx(...args))
}

export const formatTitle = (title: string, limit: number = 12) => {
  if (!title) return ''
  const lastDotIndex = title.lastIndexOf('.')

  if (lastDotIndex === -1) {
    return title.length > limit ? title.substring(0, limit) + '...' : title
  }

  const name = title.substring(0, lastDotIndex)
  const extension = title.substring(lastDotIndex)

  const truncatedName = name.length > limit ? name.substring(0, limit) + '...' : name

  return `${truncatedName}${extension}`
}

const dateFormatter = new Intl.DateTimeFormat(window.context.locale, {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'UTC'
})

export const formatDateFromMs = (ms: number) => dateFormatter.format(ms)