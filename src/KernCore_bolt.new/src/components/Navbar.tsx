import { useState, useEffect } from 'react'
import { Globe, Search, Mail, Phone, Menu, X, ChevronDown } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
  const { t, toggleLang, lang } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [t.navAbout, t.navServices, t.navIndustries, t.navCaseStudies]

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Utility bar */}
      <div className="bg-navy-dark text-white text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-end items-center gap-6 py-2">
          <a href="mailto:info@kerncore.com" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Mail size={13} />
            <span>info@kerncore.com</span>
          </a>
          <a href="tel:+966500000000" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Phone size={13} />
            <span dir="ltr">+966 50 000 0000</span>
          </a>
          <span className="text-white/40">|</span>
          <span className="text-white/80">{t.utilHealthcare}</span>
          <span className="text-white/80">{t.utilFinance}</span>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`bg-white transition-all duration-300 ${
          scrolled ? 'nav-scrolled py-2' : 'py-3 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-navy rounded flex items-center justify-center">
              <span className="text-white font-extrabold text-xl">K</span>
            </div>
            <span className="text-2xl font-extrabold text-navy tracking-tight">KernCore</span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link} className="relative group">
                <span className="nav-link flex items-center gap-1">
                  {link}
                  <ChevronDown size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </span>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-accent transition-colors"
              aria-label="Switch language"
            >
              <Globe size={18} />
              <span>{t.navLanguage}</span>
            </button>
            <button className="text-navy hover:text-accent transition-colors hidden sm:block" aria-label="Search">
              <Search size={20} />
            </button>
            <a href="#contact" className="btn-primary text-sm hidden sm:inline-block">
              {t.navContact}
            </a>
            <button
              className="lg:hidden text-navy"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link}>
                  <span className="nav-link block py-1">{link}</span>
                </li>
              ))}
              <li>
                <a href="#contact" className="btn-primary text-sm inline-block mt-2">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
