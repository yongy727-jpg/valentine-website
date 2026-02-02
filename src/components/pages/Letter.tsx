import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
export function Letter() {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <div className="h-full flex flex-col items-center justify-center relative p-2 sm:p-4 md:p-8 overflow-y-auto">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute text-rose-dark/10"
          initial={{
            x: Math.random() * 100 - 50 + '%',
            y: Math.random() * 100 - 50 + '%',
            rotate: Math.random() * 360
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`
          }}>

            <Heart size={24 + Math.random() * 24} fill="currentColor" />
          </motion.div>
        )}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-xl w-full bg-white/40 backdrop-blur-sm p-4 sm:p-6 md:p-8 lg:p-12 rounded-lg shadow-sm border border-white/60 relative">

        <motion.h2
          variants={item}
          className="text-2xl sm:text-3xl md:text-4xl font-serif text-rose-dark mb-4 sm:mb-6 md:mb-8 text-center">

          My Dearest Shang Yen,
        </motion.h2>

        <motion.div
          variants={item}
          className="space-y-4 sm:space-y-5 md:space-y-6 text-base sm:text-lg md:text-xl lg:text-2xl font-body leading-relaxed text-text">

          <p>
            We've been chatting for about 4 months now and honestly, getting to know you has been one of the nicest parts of my days.
          </p>
          <p>
            You have this way of making me feel comfortable, happy… and special in a way I didn't expect.
          </p>
          <p>
            I really enjoy talking to you, laughing with you and just sharing small things about our days.
          </p>
          <p>
            With Valentine's Day coming, I was hoping…
          </p>
          <p>
            Would you let me take you out for dinner? I would really love to spend that evening with you.
          </p>
        </motion.div>

        <motion.div variants={item} className="mt-6 sm:mt-8 md:mt-12 text-right">
          <p className="font-script text-2xl sm:text-3xl text-rose-dark">
            Yours Sincerely,
          </p>
          <p className="font-serif text-base sm:text-lg mt-1 sm:mt-2 text-text/80">
            David
          </p>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 text-text/40 text-xs sm:text-sm font-serif animate-pulse">
        Turn the page...
      </div>
    </div>);

}