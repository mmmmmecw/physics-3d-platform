export interface Video {
  id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  url: string
  duration: number
  thumbnail?: string
  resources?: Resource[]
}

export interface Chapter {
  id: string
  title: string
  titleAr: string
  description: string
  videos: Video[]
  progress?: number
}

export interface Subject {
  id: string
  title: string
  titleAr: string
  color: string
  icon: string
  chapters: Chapter[]
  totalDuration: number
}

export interface Course {
  id: string
  title: string
  titleAr: string
  subjects: Subject[]
}

export interface Resource {
  id: string
  title: string
  type: 'pdf' | 'doc' | 'image'
  url: string
  size?: number
}

export interface User {
  id?: string
  name: string
  email?: string
  watchedVideos: string[]
  progress: Record<string, number>
  bookmarks: string[]
}

export interface Experiment {
  id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  duration: number
}

export interface NavigationState {
  currentSubject?: string
  currentChapter?: string
  sidebarOpen: boolean
}
