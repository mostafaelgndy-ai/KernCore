import { useRef } from 'react'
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

  // Duplicate logos once for seamless looping
  const logos = [...PARTNERS, ...PARTNERS]

  const scroll = (direction: number) => {
    const track = trackRef.current
    if (!track) return

    const amount = 220

    track.scrollBy({
      left: direction * amount,
      behavior: 'smooth',
    })

    const half = track.scrollWidth / 2

    requestAnimationFrame(() => {
      if (track.scrollLeft >= half) {
        track.scrollLeft -= half
      } else if (track.scrollLeft <= 0) {
        track.scrollLeft += half
      }
    })
  }

  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight

  return (
    <section className="py-12 md:py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500 mb-8">
          {t.trustedTitle}
        </h3>

        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className={`logo-track ${
              dir === 'rtl' ? 'animate-marquee-rtl' : 'animate-marquee'
            }`}
          >
            {logos.map((name, i) => (
              <div
                key={i}
                className="logo-item grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all"
              >
                <span className="text-2xl font-bold text-gray-400 whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>

            {/* No Need For the Two Buttons At all */}
        {/* <div className="flex justify-center gap-2 mt-6">
          <button
            onClick={() => scroll(dir === 'rtl' ? -1 : 1)}
            className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
          >
            <PrevIcon size={16} />
          </button>

          <button
            onClick={() => scroll(dir === 'rtl' ? 1 : -1)}
            className="w-9 h-9 rounded-full border border-gray-300 text-gray-500 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
          >
            <NextIcon size={16} />
          </button>
        </div> */}
      </div>
    </section>
  )
}