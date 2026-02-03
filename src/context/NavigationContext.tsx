'use client'

import React, { createContext, useContext, useState } from 'react'
import { NavigationState } from '@/types'

const NavigationContext = createContext<{
  state: NavigationState
  setSubject: (subject: string) => void
  setChapter: (chapter: string) => void
  toggleSidebar: () => void
} | undefined>(undefined)

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<NavigationState>({
    currentSubject: undefined,
    currentChapter: undefined,
    sidebarOpen: true,
  })

  const setSubject = (subject: string) => {
    setState(prev => ({ ...prev, currentSubject: subject }))
  }

  const setChapter = (chapter: string) => {
    setState(prev => ({ ...prev, currentChapter: chapter }))
  }

  const toggleSidebar = () => {
    setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }))
  }

  return (
    <NavigationContext.Provider value={{ state, setSubject, setChapter, toggleSidebar }}>
      {children}
    </NavigationContext.Provider>
  )
}

export const useNavigation = () => {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error('useNavigation must be used within NavigationProvider')
  }
  return context
}
