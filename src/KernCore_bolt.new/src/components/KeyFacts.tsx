import { useLanguage } from '../context/LanguageContext'

export default function KeyFacts() {
  const { t } = useLanguage()

  const stats = [
    { num: t.keyFact1Number, label: t.keyFact1Label },
    { num: t.keyFact2Number, label: t.keyFact2Label },
    { num: t.keyFact3Number, label: t.keyFact3Label },
    { num: t.keyFact4Number, label: t.keyFact4Label },
  ]

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Title */}
          <div className="lg:col-span-4">
            <span className="section-label">{t.trustedTitle}</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy leading-tight mt-2">
              {t.keyFactsTitle}
            </h2>
          </div>

          {/* Stats grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 border-l border-gray-200">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="stat-animate px-5 py-4 border-r border-gray-200 flex flex-col gap-2"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="stat-number">{s.num}</span>
                  <span className="text-sm text-gray-600 leading-snug">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Mission statement */}
            <p className="mt-8 text-center text-lg text-navy-dark/80 leading-relaxed max-w-3xl mx-auto">
              {t.keyFactsMission}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
