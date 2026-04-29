import Link from 'next/link'

const features = [
  {
    icon: 'https://www.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/icon-image-quality-1722249800733.png',
    title: 'Classroom & Core Learning',
    points: [
      '1100+ Hours of In-Depth Classroom Teaching',
      '125+ Hours of Current Affairs Classes',
      'Dedicated Answer Writing Sessions',
      'Dedicated Essay Writing Sessions',
      'Dedicated Strategy Sessions',
    ],
  },
  {
    icon: 'https://cdnstatic.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/writing-1727432400174.png',
    title: 'Testing & Assessment Framework',
    points: [
      '40+ Weekly/Monthly Class Tests',
      '50+ Prelims Booster Tests',
      '12 GS Mains Tests',
      '5 Essay Tests',
    ],
  },
  {
    icon: 'https://www.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/icon-image-syllabus-1722249640169.png',
    title: 'Study Material & Content Support',
    points: [
      '19 Comprehensive Books for General Studies',
      '12 Monthly Current Affairs Magazines',
      'Class Handouts and PDFs',
      'Dedicated Study Material for CAP, MAC, Ethics & Essay Programmes',
    ],
  },
  {
    icon: 'https://cdnstatic.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/doubt-1727432356809.png',
    title: 'Doubt Resolution & Mentorship Support',
    points: [
      'Faculty Driven Doubt Resolution during & after Classes',
      'One-on-One Support by Academic Coach',
      'Strategy sessions by latest toppers',
    ],
  },
  {
    icon: 'https://www.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/icon-image-mode-1722250022731.png',
    title: 'Digital & Flexible Learning Access',
    points: [
      'Access to Recorded Classes for Live-online batches as per course availability',
      'Recorded video Access for Missed Classes in Offline Batches',
      'Upto 100 hours of offline/online class access in the next year\'s batch for revision',
      'Access to Digital Content via NEXT IAS App',
    ],
  },
  {
    icon: 'https://www.nextias.com/cdn-cgi/image/format=auto/resources/images/icons/icon-image-test-1722250138145.png',
    title: 'Post-Course Completion Support',
    points: [
      'CAP (Current Affairs for Prelims)',
      'MAC (Mains Advanced Course)',
      'Ethics Enhancer Programme',
      'Essay Guidance Programme',
      'Interview Guidance Programme',
    ],
  },
]

export default function GSFoundation() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-8">
      <div className="flex gap-2 items-start justify-center">
        <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
        <Link href="https://www.nextias.com/classroom-courses/foundation-course-gs">
          <h2 className="heading-2 hover:text-[#015ba5] transition-colors">
            GS Foundation Course for UPSC CSE 2027
          </h2>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4 mb-5">
        {features.map((f) => (
          <div key={f.title} className="feature-box">
            <img src={f.icon} alt={f.title} className="feature-img mb-3" loading="lazy" />
            <h3 className="feature-title mb-4">{f.title}</h3>
            <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
              {f.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
