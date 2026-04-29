'use client'
import { useState } from 'react'

export default function ReadMoreSections() {
  const [open1, setOpen1] = useState(false)
  const [open2, setOpen2] = useState(false)

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Section 1 */}
      <div className="mb-8 mt-12">
        <div className="flex gap-2 items-start justify-center">
          <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
          <h2 className="heading-2">NEXT IAS - Best IAS Coaching in Delhi for UPSC CSE Preparation</h2>
        </div>

        <p className="mt-4 text-base leading-7">
          Next IAS is one of the <strong>Best IAS Coaching in Delhi</strong> because we provide quality integrated
          preparation for prelims, mains and interview all 3 stages of UPSC Civil Services Exam (CSE). We primarily
          focus on the conceptual clarity of basics, analytical understanding of advance topics, regular assessments,
          answer writing practice to ensure that all our students are well prepared to tackle the requirement and
          competition of UPSC Civil Services Exam.
        </p>

        <div
          className="pl-5 bg-[#f1f8fb] rounded-xl border-l-[5px] border-[#004aad] overflow-hidden transition-all duration-500"
          style={{ maxHeight: open1 ? '3000px' : '0' }}
        >
          <div className="mt-3">
            <ol className="list-decimal list-inside pl-4 space-y-2 mb-3 text-base">
              {[
                'Subject-wise In-depth Integrated Classes by Highly Experienced Teachers',
                'Regular Prelims MCQ Test & Mains Answer Writing Practice',
                'Strategy Session by Recently Selected Toppers',
                'Doubt Solving & Mentor Support after Classes',
                'Well Researched & Latest Study Material',
                'Dedicated Academic Coach for Syllabus Planning',
                'Comprehensive Learning From the basics of NCERT to Advance GS Classes',
                'High-tech Online Infrastructure for Digital Learning',
                'Prelims Booster Test Series with Value Addition Material',
                'Mains Test Series with Answer Writing Approach Classes',
                'Current Affairs Classes with Multidimensional Approach',
                'Special Essay Writing Classes & Practice',
                'Dedicated Ethics Classes & Case Studies Practice',
                'Mock-Interview by Former UPSC Board Members',
                'DAF Discussion and Technical Sessions by B. Singh Sir',
                'Interview Related Study Material Crafted as per CSE Transcripts',
                'World-class Infrastructure with Fire & All Safety Complaints as Per Govt. Norms',
              ].map((item) => <li key={item}>{item}</li>)}
            </ol>

            <h2 className="heading-2 text-center mb-3 mt-5">
              NEXT IAS - Best UPSC Coaching in Delhi with Highly Experienced Faculties
            </h2>

            <p>From the inception till date, NEXT IAS has developed a deeper and familiar relationship with its students. We believe NEXT IAS is not just an institute, it is the second home to all the students who left their hometown and travelled a long distance to fulfill their dreams.</p>
            <p>The institute has always empowered the students to achieve their goal by consistently producing toppers which includes Proven Non IGP 7 Selections in Top-10 Results in UPSC CSE 2025. NEXT IAS is <strong>Trusted as Best Institute for UPSC Coaching in Delhi</strong> because we have top teachers of India with an average experience of 10-15+ years.</p>
            <p>The combination of highly experienced faculty, regular classroom tests, personal guidance, and a customized learning environment with Learning Management System (LMS) makes NEXT IAS the No.1 choice for Civil Services aspirants who aim for nothing but the best.</p>
            <p>NEXT IAS is <strong>Top IAS Coaching in Karolbagh, Old Rajinder Nagar</strong> having offline and online classroom courses with updated study material, postal courses for the Civil Services Examination preparation. Here, students are always encouraged and motivated to engage in constructive discussions, providing a positive yet competitive environment that enhances their qualitative learning experience.</p>
          </div>
        </div>

        <button className="read-more-btn" onClick={() => setOpen1(!open1)}>
          {open1 ? 'Read less' : 'Read more...'}
        </button>
      </div>

      {/* Section 2 */}
      <div className="mb-8">
        <div className="flex gap-2 items-start justify-center">
          <div className="bg-[#ff5761] w-1.5 h-7 mt-0.5 flex-shrink-0" />
          <h2 className="heading-3 mt-1">Why NEXT IAS is Best IAS/UPSC Coaching in India</h2>
        </div>

        <p className="mt-4 text-base leading-7">
          Learning with NEXT IAS provides you the Best Faculties of IAS/UPSC Coaching in India because of our
          disciplined teaching approach which aligns with the latest trend of UPSC civil services exam.
        </p>

        <div
          className="pl-5 bg-[#f1f8fb] rounded-xl border-l-[5px] border-[#004aad] overflow-hidden transition-all duration-500"
          style={{ maxHeight: open2 ? '3000px' : '0' }}
        >
          <div>
            <p>We regularly update the content to meet dynamic exam requirements with advanced courses like GS Foundation, CSAT, AIM, PTS, MTS, CA-VA, Live-Online and IGP.</p>
            <p>Our dedicated and highly professional team undertakes rigorous research and continuous development to provide qualitative, well-researched study material and innovative teaching methodologies catering to the diverse learning needs of the aspirants.</p>
            <p>Our dynamic approach is suitable for every aspirant which provides them a distinct roadmap, expert support, and quality resources to build a strong foundation tailored to different preparation learning preferences.</p>

            <h3 className="heading-3">NEXT IAS provides the following courses for IAS/UPSC Coaching:</h3>
            <ol className="list-decimal pl-5 space-y-2">
              <li><strong>GS Foundation Course:</strong> Our 1-year course focusing on the complete preparation of Prelims, Mains and Interview.</li>
              <li><strong>ELEVATE:</strong> Our 2-year course integrated with detailed NCERT and GS Foundation Course for undergraduates or gradual syllabus coverage.</li>
              <li><strong>FAIM:</strong> Our 2-year course integrated with GS Foundation Course and Advance Mentorship with strategic guidance for working professionals.</li>
              <li><strong>First Step:</strong> Our NCERT based foundation course ideal for beginners to start with basics and build conceptual clarity.</li>
            </ol>
          </div>
        </div>

        <button className="read-more-btn" onClick={() => setOpen2(!open2)}>
          {open2 ? 'Read less' : 'Read more...'}
        </button>
      </div>
    </div>
  )
}
