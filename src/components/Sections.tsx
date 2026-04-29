import Link from 'next/link'
import ResultsSlider from './ResultsSlider'

export function FacultyAndResults() {
  return (
    <section className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-5 mt-12 mb-5">
      {/* Faculty */}
      <div className="flex-1 bg-white shadow-xl p-5">
        <div className="flex gap-2 items-start">
          <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
          <h2 className="heading-3 mt-2">About Faculty Team</h2>
        </div>
        <p className="mt-4 text-gray-800 text-base leading-7 mb-4">
          At NEXT IAS, we have best teachers of India having an average experience of 10-15+ years. Our exceptional
          panel of renowned and highly experienced faculty members always try to teach in the most simplified way.
          Our quality of class notes make sure your answers stand out unique and help you achieve top rank in the
          upsc cse examination.
        </p>
        <div className="text-right mt-8">
          <Link
            href="https://www.nextias.com/faculty-panel"
            className="text-blue-800 text-sm font-semibold hover:text-blue-800 underline decoration-2 underline-offset-4"
          >
            Read More
          </Link>
        </div>
      </div>

      {/* Results Slider */}
      <ResultsSlider />
    </section>
  )
}

export function CurrentAffairsSection() {
  const items = [
    { label: 'Daily Current Affairs', href: 'https://www.nextias.com/ca/current-affairs' },
    { label: 'Editorial Analysis', href: 'https://www.nextias.com/ca/editorial-analysis' },
    { label: 'Daily MCQs', href: 'https://www.nextias.com/daily-mcq/daily-ca-mcqs' },
    { label: 'Current Affairs Magazine', href: 'https://www.nextias.com/current-affairs-magazine' },
  ]

  return (
    <div className="w-full mt-4 py-12 px-4 explore-bg max-w-7xl mx-auto">
      <div className="flex gap-2 items-start mt-4 mb-6">
        <div className="bg-[#ff5761] w-1.5 h-7 mt-0.5 flex-shrink-0" />
        <h2 className="heading-3 mt-1">Current Affairs from Our IAS Academy in Delhi:</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.href} className="ca-card p-4">
            <div>
              <Link href={item.href} className="block bg-[#025ba5] text-white no-underline px-3 py-3 rounded text-sm font-semibold text-center hover:bg-[#003d80] transition-colors">
                {item.label}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AddressMap() {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-8 mb-8">
      <div className="flex gap-2 items-start justify-center mb-4">
        <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
        <h2 className="heading-2">NEXT IAS - Best IAS/UPSC Coaching in Delhi, Karolbagh</h2>
      </div>

      <div className="flex flex-col lg:flex-row bg-gradient-to-tr from-white to-gray-100 border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        {/* Map */}
        <div className="lg:flex-[2] relative min-h-[300px] lg:min-h-[380px]">
          <iframe
            className="absolute inset-0 w-full h-full border-0"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.538414377028!2d77.18491917451048!3d28.643593183580034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d02a28cd4dd83%3A0x591c3da8cc542d76!2sNEXT%20IAS%20-%20UPSC%20Coaching%20in%20Delhi!5e0!3m2!1sen!2sin!4v1758551074114!5m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Address */}
        <div className="lg:flex-1 bg-blue-100 p-8 flex flex-col justify-center border-t-4 border-dashed border-gray-300 lg:border-t-0 lg:border-l-4">
          <h3 className="heading-3 text-center mb-4 mt-2">NEXT IAS Old Rajinder Nagar Centre</h3>
          <ul className="list-none p-0 m-0 space-y-5 text-gray-800">
            <li className="flex items-start gap-3 mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 text-[#015ba5] flex-shrink-0 mt-0.5" fill="currentColor">
                <path fillRule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" clipRule="evenodd" />
              </svg>
              <div className="text-left text-sm">
                Vivekananda House<br />
                <strong>6-B, Pusa Road, Near Karolbagh Metro Pillar No. 111, Old Rajinder Nagar, New Delhi - 110060.</strong>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <Link href="tel:8081300200" className="text-[#015ba5] font-semibold hover:underline">8081300200</Link>
            </li>
            <li className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5 text-[#015ba5] flex-shrink-0" fill="currentColor">
                <path fillRule="evenodd" d="M2.25 6.75A2.25 2.25 0 0 1 4.5 4.5h15A2.25 2.25 0 0 1 21.75 6.75v10.5A2.25 2.25 0 0 1 19.5 19.5h-15A2.25 2.25 0 0 1 2.25 17.25V6.75Zm2.19-.75 7.06 4.58a.75.75 0 0 0 .82 0L19.38 6H4.44Zm15.06 2.14-6.78 4.4a2.25 2.25 0 0 1-2.44 0L3.5 8.14v9.11c0 .41.34.75.75.75h15a.75.75 0 0 0 .75-.75V8.14Z" clipRule="evenodd" />
              </svg>
              <Link href="mailto:info@nextias.com" className="text-[#015ba5] font-semibold hover:underline">info@nextias.com</Link>
            </li>
          </ul>
          <div className="text-center mt-4">
            <Link
              href="https://maps.google.com/maps/dir//NEXT+IAS+Vivekananda+House"
              target="_blank"
              className="inline-block bg-[#025ba5] text-white px-5 py-2.5 text-sm font-semibold rounded-full shadow-md hover:shadow-lg hover:bg-[#003d80] transition-all duration-300"
            >
              Get Directions
            </Link>
          </div>
        </div>
      </div>

      {/* App Banner */}
      <div className="mt-8 mb-8">
        <Link href="https://play.google.com/store/apps/details?id=com.nextias.app" target="_blank">
          <img
            src="https://cdnstatic.nextias.com/cdn-cgi/image/format=auto/resources/images/banners/app-section-1754396654118.png"
            alt="NEXT IAS App"
            className="w-full h-auto"
            loading="lazy"
          />
        </Link>
      </div>
    </section>
  )
}

export function OurInitiatives() {
  const initiatives = [
    { href: 'https://www.nextias.com/', icon: 'https://www.nextias.com/resources/images/icons/img-4-1735211160840.png', label: 'UPSC CSE Coaching' },
    { href: 'https://www.madeeasy.in/', icon: 'https://www.nextias.com/resources/images/icons/img-3-1735211149724.png', label: 'ESE & GATE Coaching' },
    { href: 'https://www.madeeasyschool.in/', icon: 'https://www.nextias.com/resources/images/icons/img-1-1735211115171.png', label: 'CBSE K-12 School\n(Delhi & Gurugram)' },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 mt-5">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="md:w-1/4 text-center md:text-left">
          <p className="text-[#344767] text-2xl font-semibold">Our Initiatives</p>
        </div>
        <div className="md:w-3/4">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 rounded-xl">
            {initiatives.map((item) => (
              <div key={item.href} className="text-center rounded-xl">
                <div className="mx-auto mt-2 p-2 rounded w-fit">
                  <Link href={item.href} target="_blank">
                    <img src={item.icon} alt={item.label} className="w-16 h-16 mx-auto" loading="lazy" />
                  </Link>
                </div>
                <Link href={item.href} target="_blank" className="block p-3 font-medium hover:underline text-sm whitespace-pre-line">
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function ExploreCourses() {
  const courses = [
    { title: 'NCERT Concept Building Course: FIRST STEP', href: '/classroom-courses/first-step' },
    { title: 'Live/Online Course for UPSC CSE', href: '/upsc-live-class' },
    { title: 'UPSC Prelims Revision Crash Course', href: 'https://www.nextias.com/upsc-prelims-revision-course' },
    { title: 'Mains Test Series for UPSC CSE', href: '/test-series/mts' },
  ]

  return (
    <div className="max-w-7xl mx-auto mt-4 py-12 px-4 explore-bg">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((c) => (
          <div key={c.href} className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col justify-between featred-course-box">
            <p className="font-semibold text-lg mb-4">{c.title}</p>
            <div>
              <Link href={c.href} className="text-[#025ba5] font-bold underline text-base hover:text-white">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
