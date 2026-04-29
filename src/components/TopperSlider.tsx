'use client'
import { useState, useEffect, useRef, useCallback } from 'react'

const toppers = [
  { name: 'Raghav Jhunjhunwala', rank: 4, img: 'https://cdnstatic.nextias.com/resources/about/raghav-rank-4.webp', courses: 'Economics Optional Foundation Course, GS Mains Advance Course' },
  { name: 'Zinnia Aurora', rank: 6, img: 'https://cdnstatic.nextias.com/resources/images/air6.webp', courses: 'PSIR Optional Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Yashaswi Raj Vardhan', rank: 11, img: 'https://cdnstatic.nextias.com/resources/about/yashaswi-raj-vardhan-rank-11.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Prachi Honey', rank: 28, img: 'https://cdnstatic.nextias.com/resources/about/prachi-honey-rank-28.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Nancy Singh', rank: 34, img: 'https://cdnstatic.nextias.com/resources/about/nancy-singh-rank-34.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Mohit Gupta', rank: 58, img: 'https://cdnstatic.nextias.com/resources/about/mohit-gupta-rank-58.webp', courses: 'GS Foundation Course, AIM Mentorship Course, Current Affairs Course (CA-VA)' },
  { name: 'Rahul Shekhar', rank: 75, img: 'https://cdnstatic.nextias.com/resources/about/rahul.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Srajit Kumar', rank: 84, img: 'https://cdnstatic.nextias.com/resources/about/srajit.webp', courses: 'GS Foundation Course, AIM Mentorship Course' },
  { name: 'Yashvi Jain', rank: 97, img: 'https://cdnstatic.nextias.com/resources/about/yashvi-jain-rank-97.webp', courses: 'GS Foundation Course' },
  { name: 'Rishabh Sharma', rank: 116, img: 'https://cdnstatic.nextias.com/resources/about/rishabh-sharma-rank-116.webp', courses: 'Anthro Optional Foundation Course, GS Mains Advance Course' },
  { name: 'Anurag Singh', rank: 120, img: 'https://cdnstatic.nextias.com/resources/about/anurag-singh-rank-120.webp', courses: 'GS Foundation Course, GS Mains Advance Course' },
  { name: 'Vikas Singh Panwar', rank: 159, img: 'https://cdnstatic.nextias.com/resources/about/vikas-singh-panwar-rank-159.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Abhijeet Jain', rank: 170, img: 'https://cdnstatic.nextias.com/resources/about/abhijeetjain-rank-170.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Ravi Shekhar Singh', rank: 176, img: 'https://cdnstatic.nextias.com/resources/about/ravi-shekhar-singh-rank-176.webp', courses: 'GS Foundation Course, GS Mains Advance Course' },
  { name: 'Ayush Raj', rank: 199, img: 'https://cdnstatic.nextias.com/resources/about/ayush-raj-rank-199.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Gaurav Ojha', rank: 204, img: 'https://cdnstatic.nextias.com/resources/about/gaurav-ojha-rank-204.webp', courses: 'Maths Optional Foundation Course, GS Mains Advance Course' },
  { name: 'Sugandha Gupta', rank: 207, img: 'https://cdnstatic.nextias.com/resources/about/sugandha-gupta-rank-207.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Pulkit Jain', rank: 242, img: 'https://cdnstatic.nextias.com/resources/about/pulkit-jain-rank-242.webp', courses: 'Anthro Optional Foundation Course, GS Mains Advance Course' },
  { name: 'Rishul Neema', rank: 267, img: 'https://cdnstatic.nextias.com/resources/images/air267.webp', courses: 'Geography Optional Foundation Course' },
  { name: 'Aman Jhanwar', rank: 296, img: 'https://cdnstatic.nextias.com/resources/about/aman-jhanwar-rank-296.webp', courses: 'GS Foundation Course, Current Affairs Course (CA-VA)' },
  { name: 'Prashant Singh', rank: 309, img: 'https://cdnstatic.nextias.com/resources/about/prashant-singh-rank-309.webp', courses: 'GS Foundation Course, GS Mains Advance Course' },
]

function getPerPage() {
  if (typeof window === 'undefined') return 3
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 768) return 2
  return 1
}

export default function TopperSlider() {
  const [perPage, setPerPage] = useState(3)
  const [page, setPage] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const totalPages = Math.ceil(toppers.length / perPage)

  useEffect(() => {
    setPerPage(getPerPage())
    const handleResize = () => setPerPage(getPerPage())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setPage((p) => (p + 1) % totalPages), 9000)
  }, [totalPages])

  useEffect(() => {
    startTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [startTimer])

  const visible = toppers.slice(page * perPage, page * perPage + perPage)

  return (
    <div className="mt-8">
      <div className="bg-[#f7faff] rounded-3xl shadow-2xl p-6 relative">
        <div className="text-center mb-14">
          <h2 className="text-2xl font-bold text-[#344767]">Our CSE 2025 Top Rankers from Foundation Courses</h2>
        </div>

        <div className="relative py-16 px-6">
          <div className={`grid gap-6 ${perPage === 1 ? 'grid-cols-1' : perPage === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {visible.map((t) => (
              <div key={t.rank} className="topper-card relative mt-12">
                <div className="topper-avatar">
                  <img src={t.img} alt={t.name} className="w-full h-full object-contain" loading="lazy" />
                </div>
                <p className="mt-4 font-bold text-[#344767] text-xl">{t.name}</p>
                <div className="rank-badge">All India Rank-{t.rank}</div>
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <small className="block text-xs mb-2">Courses Joined</small>
                  <p className="font-normal text-sm leading-tight">{t.courses}</p>
                </div>
                <p className="mt-3 text-[10px] text-gray-400">(CSE - 2025)</p>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() => { setPage((p) => (p - 1 + totalPages) % totalPages); startTimer() }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 border-none cursor-pointer flex items-center justify-center text-xl font-bold"
          >❮</button>
          <button
            onClick={() => { setPage((p) => (p + 1) % totalPages); startTimer() }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-200 border-none cursor-pointer flex items-center justify-center text-xl font-bold"
          >❯</button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setPage(i); startTimer() }}
              className="h-1.5 rounded border-none cursor-pointer transition-all"
              style={{ width: i === page ? '30px' : '15px', backgroundColor: '#5182ff', opacity: i === page ? 1 : 0.4 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
