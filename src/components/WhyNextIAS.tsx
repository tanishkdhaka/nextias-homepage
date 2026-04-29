const pillars = [
  {
    icon: 'https://cfstatic.nextias.com/cdn-cgi/image/format=auto/file_library/mix_content/2925166820960823_image.png',
    title: 'Renowned & Experienced Faculties',
    points: ['Quality Teaching', 'Concept Building', 'Thorough Coverage', 'Current based approach'],
  },
  {
    icon: 'https://cfstatic.nextias.com/cdn-cgi/image/format=auto/file_library/mix_content/430092682133917440_image.png',
    title: 'Enriched Quality Content',
    points: ['Enriched & Updated Books', 'Daily and Weekly Current Affairs Analysis & PDFs', 'Monthly Current Affairs Magazine', 'All India Pre and Mains Test Series'],
  },
  {
    icon: 'https://cfstatic.nextias.com/cdn-cgi/image/format=auto/file_library/mix_content/367018791012990300_image.png',
    title: 'Dedicated Academic Coach',
    points: ['Personalised Support', 'Mentoring and Answer Writing', 'Doubt Solving and Motivation', 'Weekly & Monthly Class Tests'],
  },
  {
    icon: 'https://cfstatic.nextias.com/cdn-cgi/image/format=auto/file_library/mix_content/518364626695085250_image.png',
    title: 'Student Centric Approach',
    points: ['Recorded lectures for back-up & revision', 'Supportive Learning Ecosystem', 'Robust Infrastructure', 'Technology Enabled Academic Sphere'],
  },
]

export default function WhyNextIAS() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-2 items-start justify-center mb-6">
        <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
        <h2 className="heading-2">Why NEXT IAS for UPSC CSE Coaching!</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {pillars.map((p) => (
          <div key={p.title} className="bg-white shadow-lg rounded-2xl p-6 flex flex-col featred-course-box">
            <div className="flex items-start justify-between mb-5">
              <h3 className="text-lg font-bold leading-snug w-3/5">{p.title}</h3>
              <div className="flex items-center justify-center rounded-lg p-2 bg-[#015ba5]">
                <img src={p.icon} alt="icon" className="w-12 h-12" loading="lazy" />
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
