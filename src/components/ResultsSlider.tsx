'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const results = [
  { year: 'CSE 2025', top10: 8, top20: 17, top100: 65 },
  { year: 'CSE 2024', top10: 7, top20: 13, top100: 59 },
  { year: 'CSE 2023', top10: 5, top20: 12, top100: 66 },
]

export default function ResultsSlider() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % results.length)
    }, 7000)
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const r = results[current]

  return (
    <div className="flex-1 bg-white shadow-xl p-5 rounded-3xl">
      <div className="flex gap-2 items-start justify-center mb-4">
        <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
        <h2 className="heading-3 mt-2">NEXT IAS Latest Results</h2>
      </div>

      <div className="min-h-[280px] flex flex-col items-center justify-center text-center">
        <span className="font-semibold text-[#015ba5] text-lg">{r.year} Selections</span>
        <p className="mb-4 text-sm text-gray-600">(from All Courses)</p>

        {[{ num: r.top10, label: 'in Top 10' }, { num: r.top20, label: 'in Top 20' }, { num: r.top100, label: 'in Top 100' }].map((item) => (
          <div key={item.label} className="text-xl mb-2 bg-blue-50 rounded-lg px-8 py-2 w-48">
            <span className="font-bold text-2xl text-[#015ba5]">{item.num}</span>{' '}
            <span className="text-gray-700">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-4 mb-4">
        {results.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i)
              if (timerRef.current) clearInterval(timerRef.current)
              timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % results.length), 7000)
            }}
            className="w-4 h-3 rounded border-none cursor-pointer transition-all"
            style={{ backgroundColor: i === current ? '#015ba5' : '#9ca3af' }}
          />
        ))}
      </div>

      <div className="text-right">
        <Link
          href="https://www.nextias.com/our-selections"
          className="text-blue-800 text-sm font-semibold hover:text-blue-800 underline decoration-2 underline-offset-4"
        >
          View Course-wise Complete Results
        </Link>
      </div>
    </div>
  )
}
