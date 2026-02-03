'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Chapter } from '@/types'

interface ChapterCardProps {
  chapter: Chapter
  subject: string
}

export const ChapterCard: React.FC<ChapterCardProps> = ({ chapter, subject }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-br from-dark to-darker border border-primary/30 rounded-lg overflow-hidden hover:border-primary/70 transition-all hover:shadow-lg hover:shadow-primary/20 group"
    >
      <Link href={`/revision/${subject}/${chapter.id}`}>
        <div className="p-6 cursor-pointer">
          <h3 className="text-xl font-bold text-light mb-2 group-hover:text-primary transition">
            {chapter.titleAr}
          </h3>
          <p className="text-gray text-sm mb-4">{chapter.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-primary font-semibold">{chapter.videos.length} فيديو</span>
            <span className="text-xs text-gray">
              {Math.round((chapter.videos.reduce((acc, v) => acc + v.duration, 0) / 60) / 60)} ساعات
            </span>
          </div>
          
          {chapter.progress !== undefined && (
            <div className="mt-4 w-full bg-darker rounded-full h-2 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${chapter.progress}%` }}
                transition={{ duration: 0.6 }}
                className="h-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
