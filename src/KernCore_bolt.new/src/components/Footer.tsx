import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-navy-dark text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-navy font-extrabold">K</span>
          </div>
          <span className="text-lg font-bold">KernCore</span>
        </div>
        <p className="text-sm text-white/70">{t.footerCopyright}</p>
        <div className="flex gap-5 text-sm">
          <a href="#" className="text-white/70 hover:text-gold transition-colors">
            {t.footerPrivacy}
          </a>
          <a href="#" className="text-white/70 hover:text-gold transition-colors">
            {t.footerTerms}
          </a>
        </div>
      </div>
    </footer>
  )
}
