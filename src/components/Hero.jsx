import React from 'react'
import { TrendingUp, Shield, Clock } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Discover and master the{' '}
            <span className="text-primary">essential SaaS tools</span>{' '}
            without breaking the bank
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A curated platform for startups and developers to find and leverage discounted SaaS deals, 
            focusing on practical bundles and early access opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="btn-primary text-lg px-8 py-4">
              Browse Featured Deals
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              View Expert Picks
            </button>
          </div>

          {/* Value propositions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-primary/10 p-3 rounded-lg mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Curated Bundles</h3>
              <p className="text-sm text-gray-600">
                Save up to 80% with our expertly curated tool packages
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-primary/10 p-3 rounded-lg mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Verified Reviews</h3>
              <p className="text-sm text-gray-600">
                Real user feedback from the startup community
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="bg-primary/10 p-3 rounded-lg mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Deal Alerts</h3>
              <p className="text-sm text-gray-600">
                Never miss limited-time offers with smart notifications
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero