'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { COURSES_DATA } from '@/utils/contentData'
import { ActivationCodeModal } from '@/components/ActivationCodeModal'

interface User {
  id: string;
  email: string;
  unlockedSections: string[];
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function RevisionPage() {
  const [user, setUser] = useState<User | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState<{ id: string; name: string } | null>(null);

  useEffect(() => {
    const loadUser = () => {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          setUser(userData);
          console.log('[RevisionPage] User loaded:', userData);
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    };

    // Load initially
    loadUser();

    // Listen for storage changes (when activated in modal)
    const handleStorageChange = () => {
      console.log('[RevisionPage] Storage change detected');
      loadUser();
    };
    
    window.addEventListener('storage', handleStorageChange);
    // Custom event للتحديث من نفس نافذة المتصفح
    window.addEventListener('userActivated', handleStorageChange as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userActivated', handleStorageChange as EventListener);
    };
  }, []);

  useEffect(() => {
    // When modal is closed, reload user data to see updated sections
    if (!modalOpen) {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          setUser(userData);
          console.log('[RevisionPage] Modal closed, reloaded user:', userData);
        } catch (e) {
          console.error('Error parsing user data:', e);
        }
      }
    }
  }, [modalOpen]);

  const handleActivationSuccess = (sectionId: string) => {
    // Update user state with new unlocked section
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const updatedUser = JSON.parse(userStr);
      setUser(updatedUser);
    }
  };

  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-dark to-darker">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-4">
            <span className="gradient-text">مركز المراجعة الشامل</span>
          </h1>
          <p className="text-xl text-gray max-w-2xl mx-auto">
            اختر الموضوع الذي تريد مراجعته لتبدأ رحلتك التعليمية
          </p>
        </motion.div>

        {/* Subjects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {COURSES_DATA.map((subject) => {
            const isUnlocked = user ? user.unlockedSections.includes(subject.id) : false;
            
            return (
              <motion.div
                key={subject.id}
                variants={item}
                className="group"
              >
                {isUnlocked ? (
                  <Link href={`/revision/${subject.id}`}>
                    <div className={`bg-gradient-to-br from-dark to-darker border-2 border-transparent group-hover:border-primary/70 rounded-2xl p-8 transition-all hover:shadow-lg h-full relative
                      group-hover:shadow-primary/20 cursor-pointer`}>
                      
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-6xl">{subject.icon}</div>
                        <div className="flex gap-2">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-primary">
                            {subject.chapters.length} فصول
                          </span>
                        </div>
                      </div>

                      <h2 className="text-3xl font-bold text-light mb-2 group-hover:text-primary transition">
                        {subject.titleAr}
                      </h2>

                      <p className="text-gray mb-6 leading-relaxed">
                        {subject.id === 'electricity'
                          ? 'تعلم الكهربية والمجالات الكهرومغناطيسية والدوائر الكهربية'
                          : 'استكشف الفيزياء الحديثة والفوتونات والفيزياء النووية'}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray">
                          {subject.chapters.reduce((acc, ch) => acc + ch.videos.length, 0)} فيديو
                        </span>
                        <span className="text-primary font-semibold group-hover:translate-x-2 transition-transform">
                          ابدأ الآن →
                        </span>
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div
                    onClick={() => {
                      setSelectedSection({ id: subject.id, name: subject.titleAr });
                      setModalOpen(true);
                    }}
                    className={`bg-gradient-to-br from-dark to-darker border-2 border-amber-500/50 group-hover:border-amber-500/80 rounded-2xl p-8 transition-all hover:shadow-lg hover:shadow-amber-500/30 h-full relative cursor-pointer`}>

                      <div className="flex items-start justify-between mb-4">
                        <div className="text-6xl">{subject.icon}</div>
                        <div className="flex gap-2">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-primary">
                            {subject.chapters.length} فصول
                          </span>
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/20 text-amber-400">
                            🔒 مقفل
                          </span>
                        </div>
                      </div>

                      <h2 className="text-3xl font-bold text-light mb-2 group-hover:text-amber-400 transition">
                        {subject.titleAr}
                      </h2>

                      <p className="text-gray mb-6 leading-relaxed">
                        {subject.id === 'electricity'
                          ? 'تعلم الكهربية والمجالات الكهرومغناطيسية والدوائر الكهربية'
                          : 'استكشف الفيزياء الحديثة والفوتونات والفيزياء النووية'}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray">
                          {subject.chapters.reduce((acc, ch) => acc + ch.videos.length, 0)} فيديو
                        </span>
                        <span className="text-amber-400 font-semibold group-hover:translate-x-2 transition-transform">
                          فعّل للوصول →
                        </span>
                      </div>
                    </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Activation Modal */}
        {selectedSection && (
          <ActivationCodeModal
            isOpen={modalOpen}
            sectionId={selectedSection.id}
            sectionName={selectedSection.name}
            onClose={() => setModalOpen(false)}
            onActivationSuccess={handleActivationSuccess}
          />
        )}
      </div>
    </div>
  )
}
