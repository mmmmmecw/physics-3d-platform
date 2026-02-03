'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Video } from '@/types'

interface VideoCardProps {
  video: Video
  subject: string
  chapter: string
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, subject, chapter }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-br from-dark to-darker border border-primary/30 rounded-lg overflow-hidden hover:border-primary/70 transition-all hover:shadow-lg hover:shadow-primary/20 group"
    >
      <Link href={`/revision/${subject}/${chapter}?video=${video.id}`}>
        <div className="cursor-pointer">
          {/* Thumbnail */}
          <div className="relative h-32 bg-darker overflow-hidden">
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt={video.titleAr}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            )}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="text-white text-4xl opacity-0 group-hover:opacity-100 transition"
              >
                ▶
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-light mb-2 line-clamp-2 group-hover:text-primary transition">
              {video.titleAr}
            </h3>
            <p className="text-sm text-gray mb-3 line-clamp-2">{video.descriptionAr}</p>
            <div className="flex items-center justify-between text-xs text-gray">
              <span>{Math.floor(video.duration / 60)} دقيقة</span>
              <span className="text-primary">▶ متابعة</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
