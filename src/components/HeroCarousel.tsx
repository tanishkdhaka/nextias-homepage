'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    href: 'https://www.nextias.com/our-selections',
    desktop: 'https://cdnstatic.nextias.com/topper-website.webp',
    mobile: 'https://cdnstatic.nextias.com/resources/images/topper-mobile.webp',
    alt: 'our selection',
  },
  {
    href: 'https://www.nextias.com/our-selections',
    desktop: 'https://cdnstatic.nextias.com/resources/images/toppers-website.webp',
    mobile: 'https://cdnstatic.nextias.com/resources/images/rankers-Banner-phone.webp',
    alt: 'our selection',
  },
  {
    href: 'https://www.nextias.com/faculty-panel',
    desktop: 'https://cdnstatic.nextias.com/cdn-cgi/image/format=auto/resources/images/banners/faculties-banner.jpeg',
    mobile: 'https://cdnstatic.nextias.com/resources/about/best-ias-upsc-coaching-phone.webp',
    alt: 'faculties',
  },
  {
    href: 'https://www.nextias.com/classroom-courses/foundation-course-gs',
    desktop: 'https://cdnstatic.nextias.com/resources/images/homepage-banner-gs-foundation-website.jpeg',
    mobile: 'https://cdnstatic.nextias.com/resources/images/homepage-banner-gs-foundation-mobile.jpeg',
    alt: 'gs foundation batches',
  },
  {
    href: 'https://www.nextias.com/optional-foundation-courses',
    desktop: 'https://cdnstatic.nextias.com/resources/about/optionals1.webp',
    mobile: 'https://cdnstatic.nextias.com/optional-banner-mobile.webp',
    alt: 'optional courses',
  },
  {
    href: 'https://www.nextias.com/classroom-courses/ca-va-program',
    desktop: 'https://cdnstatic.nextias.com/cdn-cgi/image/format=auto/resources/images/banners/ca-va.jpeg',
    mobile: 'https://cdnstatic.nextias.com/resources/images/banners/ca-va-phone.jpeg',
    alt: 'ca-va',
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length)
  }, [])

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(next, 7000)
  }, [next])

  useEffect(() => {
    startTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [startTimer])

  return (
    <div className="w-full max-w-[1330px] mx-auto px-6 py-6">
      <div className="relative overflow-hidden">
        {/* Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="min-w-full">
              <Link href={slide.href}>
                <picture>
                  <source media="(max-width: 500px)" srcSet={slide.mobile} />
                  <img
                    src={slide.desktop}
                    alt={slide.alt}
                    className="w-full object-cover"
                    style={{ height: 'clamp(150px, 35vw, 450px)' }}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </picture>
              </Link>
            </div>
          ))}
        </div>

        {/* Nav buttons */}
        <button
          onClick={() => { prev(); startTimer() }}
          className="absolute left-1 top-1/2 -translate-y-1/2 w-11 h-11 bg-blue-100 hover:bg-blue-200 rounded-full z-10 hidden md:flex items-center justify-center text-blue-800 font-bold text-lg transition-colors"
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          onClick={() => { next(); startTimer() }}
          className="absolute right-1 top-1/2 -translate-y-1/2 w-11 h-11 bg-blue-100 hover:bg-blue-200 rounded-full z-10 hidden md:flex items-center justify-center text-blue-800 font-bold text-lg transition-colors"
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); startTimer() }}
            className={`h-1.5 rounded-none transition-all duration-300 border-none cursor-pointer ${i === current ? 'w-8 bg-[#015ba5] opacity-100' : 'w-8 bg-[#015ba5] opacity-40'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
