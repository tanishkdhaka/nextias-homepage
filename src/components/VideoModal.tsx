'use client'
import { useState } from 'react'

export default function VideoModal() {
  const [isOpen, setIsOpen] = useState(true)
  const [playing, setPlaying] = useState(false)

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button
          className="absolute top-1 right-0.5 z-10 cursor-pointer bg-transparent border-none"
          onClick={() => setIsOpen(false)}
        >
          <img src="https://cdnstatic.nextias.com/resources/images/delete.png" width={30} alt="close" />
        </button>

        <div className="video-wrapper">
          {/* Thumbnail */}
          {!playing && (
            <div className="video-thumbnail" onClick={() => setPlaying(true)}>
              <img src="https://cdnstatic.nextias.com/resources/images/why-nextias.webp" alt="Why NEXT IAS" loading="eager" />
              {/* Play button */}
              <svg viewBox="0 0 68 48" className="play-btn-overlay">
                <path fill="#FF0000" d="M66.52 7.74a8 8 0 0 0-5.63-5.66C55.5 0.67 34 0.67 34 0.67s-21.5 0-26.89 1.41A8 8 0 0 0 1.48 7.74 83.3 83.3 0 0 0 0 24a83.3 83.3 0 0 0 1.48 16.26 8 8 0 0 0 5.63 5.66C12.5 47.33 34 47.33 34 47.33s21.5 0 26.89-1.41a8 8 0 0 0 5.63-5.66A83.3 83.3 0 0 0 68 24a83.3 83.3 0 0 0-1.48-16.26z" />
                <path fill="#fff" d="M45 24L27 14v20" />
              </svg>
            </div>
          )}
          {playing && (
            <iframe
              className="absolute inset-0 w-full h-full border-0 z-10"
              src="https://www.youtube.com/embed/BUZMKzHDA6A?autoplay=1&mute=0&playsinline=1"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  )
}
