import React from 'react';
import { motion } from 'framer-motion';
interface BookPageProps {
  children: React.ReactNode;
  className?: string;
  zIndex: number;
}
export function BookPage({ children, className = '', zIndex }: BookPageProps) {
  return (
    <div
      className={`absolute inset-0 w-full h-full paper-texture rounded-r-lg shadow-xl overflow-hidden ${className}`}
      style={{
        zIndex,
        transformOrigin: 'left center',
        backfaceVisibility: 'hidden'
      }}>

      <div className="absolute inset-0 border-l-2 border-black/5 bg-gradient-to-r from-black/5 to-transparent w-8 pointer-events-none" />
      <div className="relative h-full w-full p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col overflow-y-auto">
        {children}
      </div>
    </div>);

}