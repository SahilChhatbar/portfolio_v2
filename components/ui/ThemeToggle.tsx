'use client'

import { useSyncExternalStore } from 'react'
import Icon from '@/components/icons/Icon'
import { ICONS } from '@/constants/icons'

const THEME_CHANGE_EVENT = 'theme-change'

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {}

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  const handleMediaChange = () => {
    try {
      if (!localStorage.getItem('theme')) {
        document.documentElement.classList.toggle('dark', mediaQuery.matches)
        document.documentElement.style.colorScheme = mediaQuery.matches ? 'dark' : 'light'
      }
    } catch {
      // Ignore storage access errors
    }
    callback()
  }

  window.addEventListener(THEME_CHANGE_EVENT, callback)
  mediaQuery.addEventListener('change', handleMediaChange)

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback)
    mediaQuery.removeEventListener('change', handleMediaChange)
  }
}

function getSnapshot(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function getServerSnapshot(): 'dark' | 'light' {
  return 'light'
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const isDark = theme === 'dark'

  const toggleTheme = () => {
    const nextIsDark = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', nextIsDark)
    document.documentElement.style.colorScheme = nextIsDark ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`border-ink-rule bg-paper-bg text-ink-primary hover:bg-ink-primary/10 active:bg-ink-primary active:text-paper-bg inline-flex h-6 w-6 cursor-pointer items-center justify-center border p-1 transition-colors select-none ${className}`}
    >
      <span className="inline-flex items-center justify-center dark:hidden">
        <Icon
          icon={ICONS.darkMode}
          className="h-3.5 w-3.5"
          aria-hidden="true"
        />
      </span>
      <span className="hidden items-center justify-center dark:inline-flex">
        <Icon
          icon={ICONS.lightMode}
          className="h-3.5 w-3.5"
          aria-hidden="true"
        />
      </span>
    </button>
  )
}
