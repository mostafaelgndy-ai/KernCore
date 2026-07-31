import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const PARTNERS = [
  'Boubyan Bank',
  'Saudi Aramco',
  'Nielsen',
  'BPC',
  'City First Bank',
  'STC',
  'Mobily',
  'Ooredoo',
]

export default function TrustedBy() {
  const { t, dir } = useLanguage()
  const trackRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(0)

  const step = () => (trackRef.current?.offsetWidth ?? 0) / 4

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight

  const prev = () =>
    setPos((p) => {
      const s = step()
      return s ? p + s : p
    })
  const next = () =>
    setPos((p) => {
      const s = step()
      return s ? p - s : p
    })

  // Auto-scroll
  useEffect(() => {
    const id = setInterval(() => next(), 3500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="py-12 md:py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500 mb-8">
          {t.trustedTitle}
        </h3>

        <div className="relative overflow-hidden">
          <div
            ref={trackRef}
            className="logo-track transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${pos}px)` }}
          >
            {PARTNERS.map((name, i) => (
              <div
                key={i}
                className="shrink-0 h-16 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
              >
                <span className="text-2xl font-bold text-gray-400 whitespace-nowrap">{name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
            aria-label="Previous"
          >
            <PrevIcon size={16} />
          </button>
          <button
            onClick={next}
            className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
            aria-label="Next"
          >
            <NextIcon size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
