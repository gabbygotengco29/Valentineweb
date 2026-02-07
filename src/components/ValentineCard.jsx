import { useState } from 'react'

export default function ValentineCard({ onAccept }) {
  const [noHovered, setNoHovered] = useState(false)
  const [scale, setScale] = useState(1)

  const handleNoHover = () => {
    setNoHovered(true)
    setScale(Math.random() * 0.5 + 0.7)
  }

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className="relative">
        {/* Card glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
        
        {/* Main card */}
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:shadow-3xl border border-pink-100">
          {/* Decorative top border */}
          <div className="h-1 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400"></div>
          
          <div className="p-8 md:p-20 text-center">
            {/* Premium header with decorative lines */}
            <div className="mb-12">
              <div className="flex justify-center items-center gap-4 mb-8">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-pink-400"></div>
                <div className="text-8xl animate-pulse-heart" style={{ animation: 'pulseHeart 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>💕</div>
                <div className="h-px w-8 bg-gradient-to-l from-transparent to-pink-400"></div>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-display font-bold mb-4 leading-tight">
                <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-red-600 bg-clip-text text-transparent">Mahal,</span>
                <br />
                <span className="text-gray-900">Be My Valentine?</span>
              </h1>
              
              <div className="flex justify-center gap-6 mt-6 text-sm tracking-widest">
                <span className="text-gray-500 font-semibold">February 14, 2026</span>
                <span className="text-pink-400">•</span>
                <span className="text-rose-500 font-semibold">35 Months of Love</span>
              </div>
            </div>

            {/* Message with premium typography */}
            <div className="mb-12 space-y-6">
              <p className="text-2xl md:text-3xl font-display text-gray-900 font-normal">
                My Dearest Mahal,
              </p>
              <div className="space-y-5 text-gray-700">
                <p className="text-lg md:text-xl leading-relaxed font-light">
                  For almost 3 years, you've been my greatest blessing. Every moment with you has been filled with joy, laughter, and endless love.
                </p>
                <p className="text-lg md:text-xl leading-relaxed font-light">
                  You mean the world to me, and I can't imagine spending any day without you. Your smile lights up my world, and your love fills my heart.
                </p>
                <p className="text-lg md:text-xl leading-relaxed font-light">
                  This Valentine's Day, I want to celebrate us and all the beautiful memories we've created together. Will you spend February 14th with me, making even more unforgettable moments?
                </p>
              </div>
              <p className="text-2xl md:text-3xl font-display text-rose-500 pt-4">
                I love you so much. 💕
              </p>
            </div>

            {/* Decorative element */}
            <div className="flex justify-center gap-4 mb-12">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center text-xl animate-float">🌹</div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-200 to-red-200 flex items-center justify-center text-xl animate-float" style={{ animationDelay: '0.5s' }}>💐</div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center text-xl animate-float" style={{ animationDelay: '1s' }}>🌹</div>
            </div>

            {/* Premium buttons */}
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button
                onClick={onAccept}
                className="flex-1 relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full blur-lg group-hover:blur-xl opacity-75 group-hover:opacity-100 transition duration-300 group-hover:scale-105"></div>
                <div className="relative px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-white font-bold text-lg transition-all duration-200 group-hover:shadow-lg">
                  ❤️ Yes, I Will! 💕
                </div>
              </button>
              <div className="flex-1 relative">
                <button
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  style={{
                    transform: noHovered ? `scale(${scale})` : 'scale(1)',
                    position: noHovered ? 'absolute' : 'static',
                    left: noHovered ? `${Math.random() * 100 - 50}px` : 'auto',
                    top: noHovered ? `${Math.random() * 100 - 50}px` : 'auto',
                  }}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-4 px-8 rounded-full transition-all duration-200 text-lg shadow-md hover:shadow-lg border border-gray-200"
                >
                  Maybe Later 😊
                </button>
              </div>
            </div>

            {/* Decorative bottom */}
            <div className="mt-12 pt-8 border-t border-gray-100">
              <p className="text-xs text-gray-400 tracking-widest font-semibold uppercase">
                Made with all my love for you ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
