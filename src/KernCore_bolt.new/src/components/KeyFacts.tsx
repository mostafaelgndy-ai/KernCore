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
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="section-label">
            {t.trustedTitle}
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight">
            {t.keyFactsTitle}
          </h2>
        </div>

        {/* Statistics */}
        <div className="mt-14 border-l border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-animate border-r border-gray-200 px-6 lg:px-8 py-4 flex flex-col"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="stat-number">
                  {stat.num}
                </span>

                <p className="mt-3 text-base md:text-lg text-gray-600 leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <p className="mx-auto mt-16 max-w-5xl text-center text-lg md:text-xl leading-relaxed text-navy-dark/80">
          {t.keyFactsMission}
        </p>
      </div>
    </section>
  )
}