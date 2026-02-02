import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1467904234107175065/TqIv0NBTw0WlwG-Cc4fWKR_MSc63p6ssiCPOLDthGQzaZXR5UYbRTUDwiV_qQiYKOoBp';

const sendDiscordNotification = async () => {
  try {
    await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        content: '🎉 **She said YES!** 🎉\n\nShang Yen accepted your Valentine\'s Day invitation! 💕',
        embeds: [{
          title: 'Valentine\'s Day Response',
          description: 'Someone clicked "Yes, I will!" on your website!',
          color: 0xC45C5C, // rose-dark color
          timestamp: new Date().toISOString(),
        }],
      }),
    });
  } catch (error) {
    console.error('Failed to send Discord notification:', error);
  }
};

export function Question() {
  const [noBtnPosition, setNoBtnPosition] = useState({
    x: 0,
    y: 0
  });
  const [isAccepted, setIsAccepted] = useState(false);
  const notificationSent = useRef(false);
  
  const moveNoButton = () => {
    const x = (Math.random() - 0.5) * 300;
    const y = (Math.random() - 0.5) * 300;
    setNoBtnPosition({
      x,
      y
    });
  };

  const handleAccept = () => {
    setIsAccepted(true);
    if (!notificationSent.current) {
      notificationSent.current = true;
      sendDiscordNotification();
    }
  };
  return (
    <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
      <AnimatePresence>
        {isAccepted ?
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="text-center z-20">

            <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 2
            }}
            className="inline-block mb-8">

              <Heart
              size={80}
              className="text-rose-dark fill-rose-dark drop-shadow-xl sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px]" />

            </motion.div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-script text-rose-dark mb-4 sm:mb-6">
              She Said Yes!
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl font-serif text-text px-4">
              You've made me the happiest person alive! ❤️
            </p>

            {/* Simple confetti effect with CSS/DOM */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) =>
            <motion.div
              key={i}
              initial={{
                y: 0,
                x: 0,
                opacity: 1
              }}
              animate={{
                y: -500 - Math.random() * 500,
                x: (Math.random() - 0.5) * 400,
                opacity: 0,
                rotate: Math.random() * 360
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                ease: 'easeOut'
              }}
              className="absolute top-1/2 left-1/2 text-rose-dark">

                  {Math.random() > 0.5 ? '❤️' : '🌸'}
                </motion.div>
            )}
            </div>
          </motion.div> :

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          className="text-center w-full max-w-2xl px-4">

            <motion.div
            animate={{
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity
            }}
            className="mb-12 flex justify-center">

              <div className="relative">
                <div className="absolute inset-0 bg-rose-dark/20 blur-xl rounded-full animate-pulse-glow"></div>
                <Heart
                size={70}
                className="text-rose-dark fill-rose-dark relative z-10 sm:w-[85px] sm:h-[85px] md:w-[100px] md:h-[100px]" />

                <Sparkles className="absolute -top-4 -right-4 text-yellow-500 animate-bounce" />
              </div>
            </motion.div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-serif text-text mb-6 sm:mb-8 md:mb-12 leading-tight px-2">
              Will You Be My Valentine?
            </h2>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-12 min-h-[120px] sm:min-h-[140px] md:h-32 relative px-4">
              <motion.button
              whileHover={{
                scale: 1.1
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={handleAccept}
              className="px-8 sm:px-10 md:px-12 py-3 sm:py-3.5 md:py-4 bg-rose-dark text-white font-serif text-base sm:text-lg md:text-xl rounded-full shadow-lg active:bg-rose-dark/90 hover:bg-rose-dark/90 hover:shadow-rose-dark/30 transition-all z-10 touch-manipulation w-full sm:w-auto"
              style={{ minWidth: '200px', minHeight: '48px' }}>

                Yes, I will! 💕
              </motion.button>

              <motion.button
              animate={{
                x: noBtnPosition.x,
                y: noBtnPosition.y
              }}
              onHoverStart={moveNoButton}
              onClick={moveNoButton}
              className="px-8 sm:px-10 md:px-12 py-3 sm:py-3.5 md:py-4 bg-white border-2 border-text/20 text-text/60 font-serif text-base sm:text-lg md:text-xl rounded-full active:bg-gray-50 hover:bg-gray-50 transition-colors z-10 touch-manipulation w-full sm:w-auto"
              style={{ minWidth: '120px', minHeight: '48px' }}>

                No
              </motion.button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}