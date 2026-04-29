import Link from 'next/link'

const englishCourses = [
  { label: 'GS Courses', href: 'https://www.nextias.com/classroom-courses/foundation-course-gs' },
  { label: 'Optional Courses', href: 'https://www.nextias.com/optional-foundation-courses' },
  { label: 'Mentorship', href: 'https://www.nextias.com/aim-program' },
  { label: 'Prelims Test Series', href: 'https://www.nextias.com/test-series/general-studies' },
  { label: 'CSAT Course', href: 'https://www.nextias.com/classroom-courses/csat-course-prelims' },
  { label: 'Current Affairs', href: 'https://www.nextias.com/classroom-courses/ca-va-program' },
]

const hindiCourses = [
  { label: 'सामान्य अध्ययन', href: 'https://www.nextias.com/hindi/foundation-courses' },
  { label: 'प्रिलिम्स टेस्ट सीरीज़', href: 'https://www.nextias.com/hindi/test-series/general-studies-offline' },
  { label: 'मेन्स टेस्ट सीरीज़', href: 'https://www.nextias.com//hindi/test-series/mts' },
  { label: 'मेंटरशिप', href: 'https://www.nextias.com/hindi/aim-program' },
  { label: 'सीसैट कोर्स', href: 'https://www.nextias.com/hindi/classroom-courses/csat-course-prelims' },
  { label: 'सीसैट टेस्ट सीरीज़', href: 'https://www.nextias.com/hindi/test-series/csat' },
]

export default function CourseBoxes() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 mb-5 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
        {/* English Card */}
        <div className="course-card w-full">
          <div className="mb-3 text-center">
            <span className="inline-block bg-red-600 text-white text-lg font-extrabold px-3 py-2 rounded-md">
              English Courses
            </span>
          </div>
          <div className="course-btn-grid">
            {englishCourses.map((c) => (
              <Link key={c.href} href={c.href} className="course-btn text-center">
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Hindi Card */}
        <div className="course-card w-full">
          <div className="mb-3 text-center">
            <span className="inline-block bg-red-600 text-white text-lg font-extrabold px-3 py-2 rounded-md">
              हिंदी कोर्सिस
            </span>
          </div>
          <div className="course-btn-grid">
            {hindiCourses.map((c) => (
              <Link key={c.href} href={c.href} className="course-btn text-center">
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
