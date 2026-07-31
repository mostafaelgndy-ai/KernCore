import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import KeyFacts from './components/KeyFacts'
import TrustedBy from './components/TrustedBy'
import Offerings from './components/Offerings'
import CTASection from './components/CTASection'
import SuccessStories from './components/SuccessStories'
import Footer from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <KeyFacts />
        <TrustedBy />
        <Offerings />
        <CTASection />
        <SuccessStories />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
