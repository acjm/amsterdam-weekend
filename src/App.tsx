import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { TripProvider } from './lib/state'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Overview } from './components/Overview'
import { AmsterdamTen } from './components/AmsterdamTen'
import { Itinerary } from './components/itinerary/Itinerary'
import { Birthday } from './components/birthday/Birthday'
import { EveningDinners } from './components/EveningDinners'
import { BudgetPlanner } from './components/BudgetPlanner'
import { FieldNotes } from './components/FieldNotes'
import { Footer } from './components/Footer'
import { PrintItinerary } from './components/PrintItinerary'
import { LazySection } from './components/ui/LazySection'

const MapSection = lazy(() => import('./components/map/MapSection'))

export default function App() {
  return (
    <TripProvider>
      <MotionConfig reducedMotion="user">
        <a href="#weekend" className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-card focus:px-4 focus:py-2">
          Skip to the itinerary
        </a>
        <div className="no-print">
          <Nav />
          <main>
            <Hero />
            <Overview />
            <AmsterdamTen />
            <Itinerary />
            <Birthday />
            <EveningDinners />
            <LazySection id="map" minHeight={720}>
              <Suspense fallback={<div className="h-[720px]" />}>
                <MapSection />
              </Suspense>
            </LazySection>
            <BudgetPlanner />
            <FieldNotes />
          </main>
          <Footer />
        </div>
        <PrintItinerary />
      </MotionConfig>
    </TripProvider>
  )
}
