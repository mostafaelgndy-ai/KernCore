import { useState } from 'react'
import { Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const TAB_KEYS = ['offeringTab1', 'offeringTab2', 'offeringTab3'] as const

const SUBSERVICES: Record<number, string[]> = {
  1: [
    'Custom Web Application Development',
    'Frontend & Single Page Apps (SPA)',
    'E-Commerce & Portal Development',
    'Backend API & Cloud Integration',
    'UI/UX Responsive Design',
    'CMS & Modern Stack Solutions',
  ],
  2: [
    'iOS & Android Native App Development',
    'Cross-Platform Solutions (Flutter / React Native)',
    'Mobile UI/UX Design & Prototyping',
    'Enterprise Mobile Solutions',
    'App Store Optimization & Launch Support',
    'API Integration & Maintenance',
  ],
  3: [
    'Web & Mobile Application Security Testing',
    'Vulnerability & Penetration Assessment',
    'Data Protection & Encryption Practices',
    'Security Code Review & Audit',
    'Infrastructure & API Security Assessment',
    'Compliance Guidance & Best Practices',
  ],
}

export default function Offerings() {
  const { t, dir } = useLanguage()
  const [active, setActive] = useState(0)

  const headings = [t.offeringTab1Heading, t.offeringTab2Heading, t.offeringTab3Heading]
  const descs = [t.offeringTab1Desc, t.offeringTab2Desc, t.offeringTab3Desc]
  const Arrow = dir === 'rtl' ? '←' : '→'

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <span className="section-label">{t.offeringsTitle}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy mt-2">{t.offeringsTitle}</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left tabs */}
          <div className="lg:col-span-1 flex flex-col gap-1">
            {TAB_KEYS.map((key, i) => (
              <button
                key={key}
                onClick={() => setActive(i)}
                className={`offering-tab ${
                  active === i ? 'offering-tab-active' : 'offering-tab-inactive'
                }`}
              >
                {t[key]}
              </button>
            ))}
          </div>

          {/* Right content */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-8">
            <div key={active} className="tab-content-enter">
              <h3 className="text-2xl font-bold text-navy mb-3">{headings[active]}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{descs[active]}</p>

              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {SUBSERVICES[active + 1].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <Check size={18} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-1 font-semibold text-navy hover:text-accent transition-colors"
              >
                {t.offeringDetails.replace('→', Arrow).replace('←', Arrow)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
