"use client"
import HeroCarousel from '@/components/HeroCarousel'
import CourseBoxes from '@/components/CourseBoxes'
import WhyNextIAS from '@/components/WhyNextIAS'
import GSFoundation from '@/components/GSFoundation'
import AboutSection from '@/components/AboutSection'
import BatchesTable from '@/components/BatchesTable'
import TopperSlider from '@/components/TopperSlider'
import ReadMoreSections from '@/components/ReadMoreSections'
import VideoModal from '@/components/VideoModal'
import {
  FacultyAndResults,
  CurrentAffairsSection,
  AddressMap,
  OurInitiatives,
  ExploreCourses,
} from '@/components/Sections'

export default function HomePage() {
  return (
    <main>
      <VideoModal />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Page H1 */}
      <div className="max-w-7xl mx-auto px-4 py-1">
        <div className="flex gap-2 items-start mt-1 justify-center">
          <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
          <h1 className="heading-1 mb-2 mt-2">NEXT IAS - IAS/UPSC Coaching in Delhi</h1>
        </div>
      </div>

      {/* English/Hindi Course Boxes */}
      <CourseBoxes />

      {/* Why NEXT IAS */}
      <WhyNextIAS />

      {/* GS Foundation Curriculum */}
      <GSFoundation />

      {/* About Section */}
      <AboutSection />

      {/* Faculty & Results */}
      <FacultyAndResults />

      {/* Batches Table */}
      <BatchesTable />

      {/* About UPSC Classes */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex gap-2 items-start">
          <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
          <h2 className="heading-2 mt-2">About UPSC Classes in Delhi</h2>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 items-start mt-4">
          <div className="w-full lg:max-w-[600px] p-5">
            <p className="text-gray-800 text-base leading-7">
              <strong>UPSC Civil Service Examination (CSE)</strong> can be qualified in the very first attempt with the
              right approach. However, choosing a wrong preparation path may take a lot of time in the form of repeated
              exam attempts, even after multiple attempts there might be no outcome because of non-directional efforts.
              Keeping this analogy in mind, one should make the preparation strategy as per the actual requirement and
              latest trend of the examination.
            </p>
            <p className="mt-4 text-gray-800 text-base leading-7">
              The biggest challenge in the journey of IAS/UPSC Exam Preparation is its lengthy syllabus and need of
              answer writing practice. To manage such a vast syllabus, we need sequential reading, revision and proper
              practice during our exam preparation journey.
            </p>
            <p className="mt-4 text-gray-800 text-base leading-7 mb-4">
              It becomes very important to understand the entire syllabus and analyse Previous Year Question Papers
              (PYQs) as they act as a compass that provides a direction in the vast ocean of UPSC civil services exam
              process. Overall, preparing with quality guidance enhances your chances of selection and makes your
              preparation easier.
            </p>
          </div>
          {/* Callback widget */}
          <div className="w-full flex justify-center bg-[#C4E2FF30] p-5 border border-[#D0EEFF] max-w-sm">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4">
                <img
                  alt="Call back illustration"
                  width={278}
                  height={139}
                  className="rounded-md"
                  src="https://www.madeeasyprime.com/_next/static/media/callbackFrame.4a6752ba.svg"
                />
              </div>
              <p className="text-xl font-semibold text-gray-900">We are here to guide you!</p>
              <p className="text-gray-600 text-lg">Raise your enquiry and<br />get callback.</p>
              <button
                type="button"
                className="mt-2 bg-[#0267b1] hover:bg-[#025a99] text-white font-medium px-10 py-2 cursor-pointer border-none transition-colors"
              >
                Request a Call Back
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CSE 2025 Toppers */}
      <div className="max-w-7xl mx-auto px-4">
        <TopperSlider />
      </div>

      {/* Read More Sections */}
      <ReadMoreSections />

      {/* Explore Courses */}
      <ExploreCourses />

      {/* Current Affairs */}
      <CurrentAffairsSection />

      {/* Address & Map */}
      <AddressMap />

      {/* Our Initiatives */}
      <OurInitiatives />
    </main>
  )
}
