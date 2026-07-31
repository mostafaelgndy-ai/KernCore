import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const STORIES = [
  {
    titleKey: 'storyCard1Title',
    tagKey: 'storyCard1Tag',
    img: 'https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Web development team',
  },
  {
    titleKey: 'storyCard2Title',
    tagKey: 'storyCard2Tag',
    img: 'https://images.pexels.com/photos/6347713/pexels-photo-6347713.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Fintech mobile app',
  },
  {
    titleKey: 'storyCard3Title',
    tagKey: 'storyCard3Tag',
    img: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cybersecurity',
  },
] as const

export default function SuccessStories() {
  const { t } = useLanguage()

  return (
    <section id="stories" className="py-16 md:py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <span className="section-label">{t.storiesTitle}</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy mt-2">{t.storiesTitle}</h2>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span className="text-sm font-semibold text-gray-600">{t.storiesFilterLabel}</span>
          <div className="relative">
            <select className="appearance-none border border-gray-300 bg-white text-sm font-medium text-gray-700 px-4 py-2 pr-9 rounded focus:outline-none focus:border-navy">
              <option>{t.storiesFilterIndustry}</option>
              <option>Banking</option>
              <option>FinTech</option>
              <option>Healthcare</option>
            </select>
            <ChevronDown size={16} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <div className="relative">
            <select className="appearance-none border border-gray-300 bg-white text-sm font-medium text-gray-700 px-4 py-2 pr-9 rounded focus:outline-none focus:border-navy">
              <option>{t.storiesFilterService}</option>
              <option>Web Development</option>
              <option>Mobile Development</option>
              <option>Cybersecurity</option>
            </select>
            <ChevronDown size={16} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORIES.map((story, i) => {
            const title = t[story.titleKey]
            const tag = t[story.tagKey]
            return (
              <article key={i} className="card-lift bg-white rounded-xl overflow-hidden shadow-sm cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.img}
                    alt={story.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wide">{tag}</span>
                  <h3 className="text-lg font-bold text-navy mt-2 mb-3 leading-snug">{title}</h3>
                  <a href="#" className="text-sm font-semibold text-navy hover:text-accent transition-colors">
                    {t.readMore}
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
