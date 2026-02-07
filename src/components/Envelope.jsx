import { useState } from 'react'
import ValentineCard from './ValentineCard'

export default function Envelope({ onAccept }) {
  const [isOpened, setIsOpened] = useState(false)

  return (
    <div className="w-full h-full flex items-center justify-center">
      {!isOpened ? (
        // Envelope
        <div
          onClick={() => setIsOpened(true)}
          className="cursor-pointer max-w-md w-full"
        >
          <div className="relative w-full bg-gradient-to-b from-red-100 to-red-50 rounded-lg shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-300 border-4 border-red-200 p-8 pt-12">
            {/* Envelope flap top - decorative */}
            <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-red-300 to-red-200 border-b-2 border-red-400"></div>

            {/* Address section at top */}
            <div className="relative z-10 mb-20">
              {/* Decorative line */}
              <div className="w-full h-px bg-red-300 mb-6"></div>

              {/* To field */}
              <div className="mb-4">
                <p className="text-xs text-gray-600 font-semibold tracking-widest uppercase">TO:</p>
                <p className="text-2xl md:text-3xl font-serif text-gray-800 font-bold">
                  Kathlyn Macasait
                </p>
              </div>

              {/* From field */}
              <div className="mb-6">
                <p className="text-xs text-gray-600 font-semibold tracking-widest uppercase">FROM:</p>
                <p className="text-lg md:text-xl font-serif text-gray-700">
                  Francis Gabrielle Gotengco
                </p>
              </div>

              {/* Decorative line */}
              <div className="w-full h-px bg-red-300"></div>
            </div>

            {/* Center message */}
            <div className="text-center my-16 relative z-10">
              <p className="text-sm text-gray-500 italic">
                A Valentine's letter for you 💌
              </p>
            </div>

            {/* Envelope seal at bottom */}
            <div className="relative z-10 flex justify-center mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-red-500 rounded-full shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">💕</span>
              </div>
            </div>

            {/* Click hint at very bottom */}
            <div className="text-center relative z-10">
              <p className="text-xs text-gray-400 italic">
                Click to open ✉️
              </p>
            </div>
          </div>
        </div>
      ) : (
        // Opened envelope with card
        <div className="w-full max-w-4xl">
          {/* Opened envelope background */}
          <div className="relative mb-8">
            {/* Envelope back */}
            <div className="bg-gradient-to-b from-red-50 to-red-100 rounded-b-lg p-8 border-4 border-red-200 border-t-0">
              {/* Envelope flaps opened */}
              <div className="absolute -top-24 left-0 right-0 h-32 flex justify-between px-8 pointer-events-none">
                <div
                  className="w-1/2 bg-gradient-to-b from-red-300 to-red-100 rounded-t-lg shadow-lg transform -rotate-12 origin-bottom"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    height: '120px',
                  }}
                ></div>
                <div
                  className="w-1/2 bg-gradient-to-b from-red-300 to-red-100 rounded-t-lg shadow-lg transform rotate-12 origin-bottom"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    height: '120px',
                  }}
                ></div>
              </div>

              {/* Card inside */}
              <div className="relative z-10 pt-8">
                <ValentineCard onAccept={onAccept} />
              </div>
            </div>
          </div>

          {/* Back button */}
          <div className="text-center mt-8">
            <button
              onClick={() => setIsOpened(false)}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full text-sm font-semibold transition-all duration-200"
            >
              ← Back to Envelope
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
