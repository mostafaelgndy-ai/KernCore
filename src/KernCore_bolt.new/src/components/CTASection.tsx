import { Calendar } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy mb-4 leading-tight">
              {t.ctaHeading}
            </h2>
            <p className="text-gray-600 leading-relaxed">{t.ctaSubtext}</p>
          </div>
          <div className="flex md:justify-end">
            <a href="#" className="btn-primary inline-flex items-center gap-2 text-base">
              <Calendar size={18} />
              {t.ctaButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
