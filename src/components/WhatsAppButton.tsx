'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = '201024271405',
  message = 'مرحباً! أود الحصول على رمز تفعيل للمنصة'
}) => {
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{
        scale: 1.1,
        boxShadow: '0 20px 40px rgba(31, 193, 86, 0.4)'
      }}
      whileTap={{ scale: 0.95 }}
      className="
        fixed
        bottom-8
        right-8
        w-16
        h-16
        bg-gradient-to-br
        from-green-400/40
        to-emerald-600/40
        backdrop-blur-lg
        border
        border-green-400/50
        rounded-full
        flex
        items-center
        justify-center
        shadow-xl
        hover:shadow-2xl
        transition-all
        duration-300
        z-50
        group
      "
      title="اتصل بنا عبر WhatsApp"
    >
      <svg
        className="w-8 h-8 text-white"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-1.51.857-2.747 2.017-3.688 3.36-.941 1.343-1.604 2.86-1.977 4.439-.373 1.579-.367 3.19.02 4.764.386 1.573 1.052 3.066 1.976 4.372.924 1.306 2.12 2.432 3.456 3.266 1.335.835 2.795 1.396 4.309 1.66 1.515.265 3.058.23 4.548-.105 1.49-.336 2.918-.998 4.156-1.956.58-.439 1.117-.948 1.601-1.514.485-.566.918-1.184 1.29-1.844.74-1.32 1.23-2.814 1.446-4.344.217-1.53.159-3.09-.173-4.61-.331-1.519-.947-2.962-1.82-4.255-.873-1.293-1.995-2.425-3.282-3.28-1.288-.854-2.72-1.444-4.208-1.749zm0 0" />
      </svg>
      
      {/* Pulse animation */}
      <motion.div
        className="
          absolute
          inset-0
          rounded-full
          border-2
          border-green-400/50
          bg-green-400/10
        "
        animate={{
          scale: [1, 1.3],
          opacity: [1, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      />
    </motion.button>
  );
};
