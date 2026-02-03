'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassButton, GlassCard } from '@/components/glass/GlassComponents';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { SECTIONS, VIDEO_DATABASE } from '@/lib/contentStructure';

interface User {
  id: string;
  email: string;
  unlockedSections: string[];
}

export default function SectionPage() {
  const params = useParams();
  const router = useRouter();
  const sectionId = params.subject as string;
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/login');
      return;
    }
    const userData = JSON.parse(userStr);
    setUser(userData);

    // Check if user has access to this section
    if (!userData.unlockedSections.includes(sectionId)) {
      router.push('/dashboard');
    }
    setLoading(false);
  }, [sectionId, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full"></div>
        </div>
      </div>
    );
  }

  const section = SECTIONS[sectionId as keyof typeof SECTIONS];
  if (!section) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <GlassCard>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">
              لم يتم العثور على القسم
            </h1>
            <GlassButton onClick={() => router.push('/dashboard')}>
              العودة للرئيسية
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl transform translate-y-1/2"></div>
      </div>

      {/* Header */}
      <header className="backdrop-blur-lg bg-white/5 border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <motion.button
            onClick={() => router.push('/dashboard')}
            whileHover={{ x: -4 }}
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            ← العودة
          </motion.button>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {section.title}
          </h1>
          <div className="w-12"></div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Section info */}
          <motion.div variants={itemVariants} className="mb-12">
            <p className="text-white/70 text-lg">
              {section.description}
            </p>
          </motion.div>

          {/* Chapters grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {section.chapters.map((chapter, index) => {
              const chapterVideos = VIDEO_DATABASE.filter(
                (v) => v.section === sectionId && v.chapter === chapter.id
              );

              return (
                <motion.div
                  key={chapter.id}
                  variants={itemVariants}
                >
                  <GlassCard
                    className="h-full cursor-pointer"
                    hover
                    delay={index * 0.1}
                  >
                    <div
                      onClick={() =>
                        router.push(
                          `/revision/${sectionId}/${chapter.id}`
                        )
                      }
                      className="space-y-6"
                    >
                      {/* Chapter header */}
                      <div>
                        <div className="text-cyan-400 text-sm font-semibold mb-2">
                          الفصل {chapter.order}
                        </div>
                        <h3 className="text-2xl font-bold text-white">
                          {chapter.name}
                        </h3>
                        <p className="text-white/70 mt-2">
                          {chapter.description}
                        </p>
                      </div>

                      {/* Videos count */}
                      <div className="flex items-center gap-2 text-white/70">
                        <svg
                          className="w-5 h-5 text-cyan-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM4 9h12v-1H4v1z" />
                        </svg>
                        <span>
                          {chapterVideos.length} فيديو
                        </span>
                      </div>

                      {/* Duration estimate */}
                      <div className="flex items-center gap-2 text-white/70">
                        <svg
                          className="w-5 h-5 text-cyan-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00-.293.707l-2.828 2.829a1 1 0 101.414 1.414L9 10.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>
                          {Math.round(
                            chapterVideos.reduce((sum, v) => sum + v.duration, 0) / 60
                          )}{' '}
                          دقيقة
                        </span>
                      </div>

                      {/* Enter button */}
                      <div className="pt-4 border-t border-white/10">
                        <GlassButton
                          className="w-full"
                          size="sm"
                        >
                          ادخل الفصل
                        </GlassButton>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </main>

      <WhatsAppButton />
    </div>
  );
}
