import Link from 'next/link'

export default function AboutSection() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="about-section">
        <div className="grid grid-cols-1 md:grid-cols-[7fr_6fr] gap-6">
          {/* Text */}
          <div>
            <div className="flex gap-2 items-start">
              <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
              <h2 className="heading-2">About NEXT IAS Institute in Delhi</h2>
            </div>
            <p className="para-text">
              The NEXT IAS is very distinct from other institutes because here our experienced faculty team analyses
              the latest exam trends and requirements very carefully to provide quality guidance to students, making
              their preparation journey easier and ultimately increasing their chances of selection. We shape our
              modules as per the latest demand of the{' '}
              <Link href="https://www.nextias.com/upsc-exam-pattern-and-syllabus" className="text-blue-700 hover:underline">
                UPSC CSE Pattern and Syllabus
              </Link>{' '}
              and ensure timely course completion.
            </p>
            <p className="para-text">
              The Institute is popular for its highly experienced teachers and proven classroom results. Our Foundation
              Courses are available in both English and Hindi medium with flexibility of Offline/Online modes. UPSC Civil
              Services Exam is conducted in three stages, where Prelims is just qualifying stage and Mains & Interview
              Marks are counted for the Final Selection.
            </p>
          </div>

          {/* Image */}
          <div className="w-full" style={{ aspectRatio: '16/9', marginTop: '3rem' }}>
            <img
              src="https://cdnstatic.nextias.com/resources/images/guest-of-honor.webp"
              alt="NEXT IAS event"
              className="w-full h-full object-cover rounded-xl shadow-md"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom paragraph */}
        <p className="para-text mt-4">
          Out of 2025 marks counted for final selection, the Mains Examination carries major weightage of 1750 marks,
          while the Interview accounts for 275 marks. Realizing the importance and challenge of the Mains exam —
          the challenge of answer writing in 150–250 words — NEXT IAS prioritizes an analysis-driven integrated
          teaching methodology. This approach sharpens three core skills: precision for Prelims, answer writing for
          Mains, and personality development for the Interview.
        </p>
      </div>
    </div>
  )
}
