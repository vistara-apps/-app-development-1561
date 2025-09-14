import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedDeals from './components/FeaturedDeals'
import Bundles from './components/Bundles'
import ExpertSpotlights from './components/ExpertSpotlights'
import Reviews from './components/Reviews'
import AlertModal from './components/AlertModal'
import { mockDeals, mockBundles, mockReviews, mockSpotlights } from './data/mockData'

function App() {
  const [user, setUser] = useState(null)
  const [showAlertModal, setShowAlertModal] = useState(false)
  const [selectedDeal, setSelectedDeal] = useState(null)
  const [alerts, setAlerts] = useState([])
  const [activeTab, setActiveTab] = useState('deals')

  const handleSignUp = (email) => {
    setUser({ email, preferences: [], savedDeals: [] })
  }

  const handleSetAlert = (deal) => {
    setSelectedDeal(deal)
    setShowAlertModal(true)
  }

  const handleConfirmAlert = () => {
    if (selectedDeal && user) {
      const newAlert = {
        id: Date.now(),
        dealId: selectedDeal.dealId,
        title: selectedDeal.title,
        expiryDate: selectedDeal.expiryDate
      }
      setAlerts([...alerts, newAlert])
      setShowAlertModal(false)
      setSelectedDeal(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700">
      <Header user={user} onSignUp={handleSignUp} alerts={alerts} />
      
      <main className="relative">
        <Hero />
        
        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            {[
              { id: 'deals', label: 'Featured Deals' },
              { id: 'bundles', label: 'Curated Bundles' },
              { id: 'spotlights', label: 'Expert Spotlights' },
              { id: 'reviews', label: 'Community Reviews' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 sm:px-6 sm:py-3 rounded-md font-medium transition-all text-sm sm:text-base ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-card'
                    : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {activeTab === 'deals' && (
            <FeaturedDeals deals={mockDeals} onSetAlert={handleSetAlert} user={user} />
          )}
          {activeTab === 'bundles' && (
            <Bundles bundles={mockBundles} />
          )}
          {activeTab === 'spotlights' && (
            <ExpertSpotlights spotlights={mockSpotlights} />
          )}
          {activeTab === 'reviews' && (
            <Reviews reviews={mockReviews} deals={mockDeals} user={user} />
          )}
        </div>
      </main>

      {showAlertModal && (
        <AlertModal
          deal={selectedDeal}
          user={user}
          onConfirm={handleConfirmAlert}
          onCancel={() => setShowAlertModal(false)}
          onSignUp={handleSignUp}
        />
      )}
    </div>
  )
}

export default App