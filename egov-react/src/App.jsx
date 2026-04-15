import LatestProducts from './components/LatestProducts'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import ImpactHero from './components/ImpactHero'
import AreasOfWork from './components/AreasOfWork'
import JourneySection from './components/JourneySection'
import DigitSection from './components/DigitSection'
import SupportersSection from './components/SupportersSection'
import SiteFooter from './components/SiteFooter'
import heroCrowd from './assets/egov/hero-crowd.svg'
import illusCertificate from './assets/egov/illus-certificate.svg'
import illusHospital from './assets/egov/illus-hospital.svg'
import digitPlatform from './assets/egov/digit-platform.svg'
import cardBlue from './assets/egov/card-blue.svg'
import cardOrange from './assets/egov/card-orange.svg'
import liveHeroBanner from './assets/egov/live-hero-banner.png'
import { PLATFORM_LINKS, SUPPORTERS, USEFUL_LINKS } from './data/landingContent'
import './styles/landing.css'

export default function App() {
  return (
    <div className="landing-shell">
      <Header />

      <main>
        <HeroBanner imageSrc={liveHeroBanner} />
        <ImpactHero backgroundImage={heroCrowd} />
        <AreasOfWork
          hospitalImage={illusHospital}
          certificateImage={illusCertificate}
        />
        <JourneySection leftCardImage={cardBlue} rightCardImage={cardOrange} />
        <DigitSection platformImage={digitPlatform} />
        <LatestProducts />
        <SupportersSection supporters={SUPPORTERS} />
      </main>

      <SiteFooter usefulLinks={USEFUL_LINKS} platformLinks={PLATFORM_LINKS} />
    </div>
  )
}
