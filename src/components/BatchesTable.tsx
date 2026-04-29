'use client'
import { useState } from 'react'
import Link from 'next/link'

const ENROLL_URL = 'https://onlineadmissions.nextias.com/login/login.aspx?ReturnUrl=%2f'

const tabs = [
  { id: 'gs', label: 'GS' },
  { id: 'gs-csat', label: 'GS + CSAT' },
  { id: 'gs-optional', label: 'GS + Optional' },
  { id: 'gs-csat-optional', label: 'GS + CSAT + Optional' },
  { id: 'gs-cava', label: 'GS + CA-VA' },
]

const batchData: Record<string, { subtitle: string; fee: string; rows: { venue: string; time: string; date: string }[] }> = {
  gs: {
    subtitle: 'GS Pre cum Main Foundation Course for CSE 2027',
    fee: 'Rs. 1,47,457 + GST',
    rows: [
      { venue: 'Old Rajinder Nagar', time: '8:00 AM - 11:00 AM', date: '4th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '11:30 AM - 2:30 PM', date: '13th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '6:00 PM - 9:00 PM', date: '14th May, 2026' },
      { venue: 'Mukherjee Nagar', time: '5:00 PM - 8:00 PM', date: '14th May, 2026' },
    ],
  },
  'gs-csat': {
    subtitle: 'GS + CSAT Pre cum Main Foundation Course for CSE 2027',
    fee: 'Rs. 1,55,933 + GST',
    rows: [
      { venue: 'Old Rajinder Nagar', time: '8:00 AM - 11:00 AM', date: '4th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '11:30 AM - 2:30 PM', date: '13th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '6:00 PM - 9:00 PM', date: '14th May, 2026' },
      { venue: 'Mukherjee Nagar', time: '5:00 PM - 8:00 PM', date: '14th May, 2026' },
    ],
  },
  'gs-optional': {
    subtitle: 'GS + Optional Foundation Course for CSE 2027',
    fee: 'Rs. 1,94,068 + GST',
    rows: [
      { venue: 'Old Rajinder Nagar', time: '8:00 AM - 11:00 AM', date: '4th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '11:30 AM - 2:30 PM', date: '13th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '6:00 PM - 9:00 PM', date: '14th May, 2026' },
    ],
  },
  'gs-csat-optional': {
    subtitle: 'GS + CSAT + Optional Foundation Course for CSE 2027',
    fee: 'Rs. 2,02,543 + GST',
    rows: [
      { venue: 'Old Rajinder Nagar', time: '8:00 AM - 11:00 AM', date: '4th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '11:30 AM - 2:30 PM', date: '13th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '6:00 PM - 9:00 PM', date: '14th May, 2026' },
    ],
  },
  'gs-cava': {
    subtitle: 'GS + Current Affairs (CA-VA) Foundation Course for CSE 2027',
    fee: 'Rs. 1,60,170 + GST',
    rows: [
      { venue: 'Old Rajinder Nagar', time: '8:00 AM - 11:00 AM', date: '4th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '11:30 AM - 2:30 PM', date: '13th May, 2026' },
      { venue: 'Old Rajinder Nagar', time: '6:00 PM - 9:00 PM', date: '14th May, 2026' },
    ],
  },
}

export default function BatchesTable() {
  const [activeTab, setActiveTab] = useState('gs')
  const data = batchData[activeTab]

  return (
    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="flex gap-2 items-start justify-center mb-4">
        <div className="bg-[#ff5761] w-1.5 h-8 mt-0.5 flex-shrink-0" />
        <h2 className="heading-2">Upcoming 2026 Batches at Delhi Centre with Fees</h2>
      </div>

      {/* Tab buttons */}
      <div className="flex justify-center mb-4">
        <div className="tabs-wrapper">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <p className="text-center text-red-600 font-semibold text-sm mb-3">{data.subtitle}</p>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
          <thead className="custom-thead">
            <tr>
              {['Venue', 'Time', 'Date', 'Fee (In One Time)', 'Admission Status'].map((h) => (
                <th key={h} className="px-6 py-3 text-white font-semibold text-sm">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm text-slate-900 custom-table">
            {data.rows.map((row, i) => (
              <tr key={i} className="table-row row-divider">
                <td className="px-6 py-4">{row.venue}</td>
                <td className="px-6 py-4">{row.time}</td>
                <td className="px-6 py-4">{row.date}</td>
                <td className="px-6 py-4">{data.fee}</td>
                <td className="px-6 py-4">
                  <Link
                    href={ENROLL_URL}
                    target="_blank"
                    className="inline-block px-4 py-2 bg-[#015ba5] text-white text-sm rounded-lg shadow hover:bg-[#003d80] transition-colors"
                  >
                    Enroll Now
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notes */}
      <div className="rounded-lg border border-slate-200 p-4 bg-blue-100 mt-5">
        <ul className="list-disc pl-5 mt-2 text-sm text-slate-700 space-y-1">
          <li><strong>GS Foundation Course Duration:</strong> 12 months</li>
          <li><strong>CSAT Duration:</strong> 3 months</li>
          <li><strong>Optional Foundation Course:</strong> 4-6 months</li>
          <li><strong>Current Affairs Value Addition (CA-VA) Year-Long Module:</strong> 10-12 months</li>
        </ul>
      </div>
      <div className="rounded-lg border border-slate-200 p-4 bg-blue-100 mt-5">
        <span className="font-semibold">Note:</span>
        <ul className="list-disc pl-5 mt-2 text-sm text-slate-700">
          <li>Installment payment facility is available.</li>
        </ul>
      </div>
    </section>
  )
}
