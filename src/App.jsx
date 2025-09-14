import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedDeals from './components/FeaturedDeals'
import BundleSection from './components/BundleSection'
import ExpertSpotlights from './components/ExpertSpotlights'
import Footer from './components/Footer'
import DealModal from './components/DealModal'
import { DealsProvider } from './context/DealsContext'

function App() {
  const [selectedDeal, setSelectedDeal] = useState(null)

  return (
    <DealsProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <Hero />
        <FeaturedDeals onDealClick={setSelectedDeal} />
        <BundleSection />
        <ExpertSpotlights />
        <Footer />
        
        {selectedDeal && (
          <DealModal
            deal={selectedDeal}
            isOpen={!!selectedDeal}
            onClose={() => setSelectedDeal(null)}
          />
        )}
      </div>
    </DealsProvider>
  )
}

export default App