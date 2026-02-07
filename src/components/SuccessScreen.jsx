export default function SuccessScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 flex items-center justify-center p-4 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Confetti hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-50px`,
              fontSize: `${1 + Math.random() * 1.5}rem`,
              animationDelay: `${Math.random() * 2}s`,
              animation: `fall ${2 + Math.random() * 3}s linear infinite`,
            }}
          >
            {['❤️', '💕', '🌹', '💐', '✨'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      <div className="relative z-10 max-w-2xl mx-auto w-full">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl blur-2xl opacity-20"></div>
        
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-pink-100">
          {/* Top gradient border */}
          <div className="h-1 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400"></div>
          
          <div className="p-8 md:p-16 text-center">
            {/* Celebration header */}
            <div className="mb-8">
              <div className="text-9xl mb-6 inline-block animate-bounce" style={{ animationDuration: '1s' }}>🎉</div>
            </div>

            <h1 className="text-6xl md:text-7xl font-display font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-red-600 bg-clip-text text-transparent">YES!</span>
            </h1>

            <div className="mb-10 space-y-4">
              <p className="text-2xl md:text-3xl font-display text-gray-900">
                You've made me the happiest person alive, Mahal! 💕
              </p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                I cannot wait to spend Valentine's Day with you and celebrate our love!
              </p>
            </div>

            {/* Heart animation */}
            <div className="flex justify-center gap-4 mb-10 text-6xl">
              <span className="animate-pulse-heart" style={{ animationDelay: '0s' }}>❤️</span>
              <span className="animate-pulse-heart" style={{ animationDelay: '0.3s' }}>💕</span>
              <span className="animate-pulse-heart" style={{ animationDelay: '0.6s' }}>❤️</span>
            </div>

            {/* Date info */}
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 mb-8 border border-pink-100">
              <p className="text-gray-900 text-xl font-semibold mb-2">
                📅 February 14, 2026
              </p>
              <p className="text-rose-600 text-base font-medium">
                Our special Valentine's Day awaits ✨
              </p>
            </div>

            {/* Footer */}
            <p className="text-sm text-gray-400 tracking-widest font-semibold uppercase">
              Forever yours 💕
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
