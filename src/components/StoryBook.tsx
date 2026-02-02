import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookPage } from './BookPage';
import { Cover } from './pages/Cover';
import { Letter } from './pages/Letter';
import { Question } from './pages/Question';
import { ChevronLeft, ChevronRight } from 'lucide-react';
export function StoryBook() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 3;
  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage((c) => c + 1);
  };
  const prevPage = () => {
    if (currentPage > 0) setCurrentPage((c) => c - 1);
  };
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start sm:justify-center bg-[#E8DCD8] p-2 sm:p-4 overflow-hidden safe-area-inset pb-20 sm:pb-4">
      {/* Table/Background Texture */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#C45C5C 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}>
      </div>

      <div className="relative w-full max-w-4xl flex-1 min-h-0 sm:min-h-auto sm:h-auto aspect-[9/16] sm:aspect-[3/4] md:aspect-[4/3] perspective-1000 max-h-[calc(100vh-100px)] sm:max-h-[90vh]">
        {/* Book Spine/Binding Effect */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-4 bg-gradient-to-r from-black/20 to-transparent z-0 transform -translate-x-1/2 hidden md:block" />

        <AnimatePresence mode="wait">
          {/* We render pages based on current state.
             For a true 3D book feel, we could stack them, but simple transitions work well for web.
             Let's try a 3D flip effect.
            */}

          <div className="relative w-full h-full shadow-2xl rounded-lg bg-cream">
            {currentPage === 0 &&
            <BookPage key="p1" zIndex={3} className="origin-left">
                <Cover onNext={nextPage} />
              </BookPage>
            }

            {currentPage === 1 &&
            <BookPage key="p2" zIndex={2} className="origin-left">
                <Letter />
              </BookPage>
            }

            {currentPage === 2 &&
            <BookPage key="p3" zIndex={1} className="origin-left">
                <Question />
              </BookPage>
            }
          </div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls - fixed at bottom on mobile so always visible on iPhone */}
      <div className="fixed sm:relative bottom-0 left-0 right-0 flex justify-center gap-4 sm:gap-8 z-50 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-0 sm:pb-0 bg-[#E8DCD8]/95 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border-t border-dusty-rose/20 sm:border-0">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className={`p-3 rounded-full bg-white/90 shadow-lg transition-all touch-manipulation ${currentPage === 0 ? 'opacity-30 cursor-not-allowed' : 'active:bg-white active:scale-95 hover:bg-white hover:scale-110 text-rose-dark'}`}
          style={{ minWidth: '44px', minHeight: '44px' }}>

          <ChevronLeft size={24} />
        </button>

        <div className="flex items-center gap-2">
          {[...Array(totalPages)].map((_, i) =>
          <div
            key={i}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-colors ${i === currentPage ? 'bg-rose-dark' : 'bg-rose-dark/20'}`} />
          )}
        </div>

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages - 1}
          className={`p-3 rounded-full bg-white/90 shadow-lg transition-all touch-manipulation ${currentPage === totalPages - 1 ? 'opacity-30 cursor-not-allowed' : 'active:bg-white active:scale-95 hover:bg-white hover:scale-110 text-rose-dark'}`}
          style={{ minWidth: '44px', minHeight: '44px' }}>

          <ChevronRight size={24} />
        </button>
      </div>
    </div>);

}