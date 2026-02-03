'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { COURSES_DATA } from '@/utils/contentData'
import { VideoCard } from '@/components/cards/VideoCard'

export default function LibraryPage() {
  const allVideos = COURSES_DATA.flatMap((subject) =>
    subject.chapters.flatMap((chapter) =>
      chapter.videos.map((video) => ({
        ...video,
        subject: subject.id,
        chapter: chapter.id,
      }))
    )
  )

  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">مكتبة الفيديوهات</span>
          </h1>
          <p className="text-xl text-gray max-w-2xl mx-auto">
            تصفح جميع فيديوهاتنا التعليمية - {allVideos.length} فيديو
          </p>
        </motion.div>

        {/* Videos Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {allVideos.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <VideoCard video={video} subject={video.subject} chapter={video.chapter} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
