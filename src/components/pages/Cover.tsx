import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
interface CoverProps {
  onNext: () => void;
}
export function Cover({ onNext }: CoverProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center relative text-center">
      {/* Decorative Corners */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          delay: 0.2
        }}
        className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 border-t-2 sm:border-t-3 md:border-t-4 border-l-2 sm:border-l-3 md:border-l-4 border-dusty-rose rounded-tl-2xl sm:rounded-tl-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          delay: 0.2
        }}
        className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 border-t-2 sm:border-t-3 md:border-t-4 border-r-2 sm:border-r-3 md:border-r-4 border-dusty-rose rounded-tr-2xl sm:rounded-tr-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          delay: 0.2
        }}
        className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 border-b-2 sm:border-b-3 md:border-b-4 border-l-2 sm:border-l-3 md:border-l-4 border-dusty-rose rounded-bl-2xl sm:rounded-bl-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          delay: 0.2
        }}
        className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 border-b-2 sm:border-b-3 md:border-b-4 border-r-2 sm:border-r-3 md:border-r-4 border-dusty-rose rounded-br-2xl sm:rounded-br-3xl" />


      {/* Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1,
          delay: 0.5
        }}
        className="z-10">

        <div className="mb-4 sm:mb-6 flex justify-center">
          <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-rose-dark fill-rose-dark/20 animate-pulse" />
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-text/60 mb-3 sm:mb-4 tracking-widest uppercase">
          For You
        </h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-script text-rose-dark mb-6 sm:mb-8 drop-shadow-sm leading-tight">
          Shang Yen
          <span className="text-3xl sm:text-4xl md:text-6xl ml-2 sm:ml-4">🌸</span>
        </h1>

        <div className="mt-8 sm:mt-12">
          <p className="text-base sm:text-lg font-body italic text-text/60 mb-3 sm:mb-4">
            A little story about us...
          </p>
          <button
            onClick={onNext}
            className="group relative px-6 sm:px-8 py-2.5 sm:py-3 bg-transparent border-2 border-dusty-rose text-text rounded-full overflow-hidden transition-all active:bg-dusty-rose/10 hover:bg-dusty-rose/10 touch-manipulation"
            style={{ minWidth: '120px', minHeight: '44px' }}>

            <span className="relative z-10 flex items-center gap-2 font-serif text-sm sm:text-base">
              Open Book
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
          </button>
        </div>
      </motion.div>
    </div>);

}