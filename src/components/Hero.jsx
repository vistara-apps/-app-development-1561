import React from 'react'
import { TrendingUp, Clock, Star } from 'lucide-react'

const Hero = () => {
  return (
    <section className="relative py-12 sm:py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-64 sm:h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 sm:w-48 sm:h-48 bg-blue-300 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
          Discover and master the essential
          <span className="block gradient-text">SaaS tools</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-white/80 mb-8 sm:mb-12 max-w-3xl mx-auto">
          A curated platform for startups and developers to find and leverage 
          discounted SaaS deals without breaking the bank.
        </p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 border border-white/20">
            <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white mb-2 sm:mb-4 mx-auto" />
            <h3 className="text-sm sm:text-lg font-semibold text-white mb-2">Curated Bundles</h3>
            <p className="text-xs sm:text-sm text-white/70">
              Tailored packages for specific startup functions
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 border border-white/20">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-white mb-2 sm:mb-4 mx-auto" />
            <h3 className="text-sm sm:text-lg font-semibold text-white mb-2">Deal Alerts</h3>
            <p className="text-xs sm:text-sm text-white/70">
              Never miss limited-time offers again
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 border border-white/20">
            <Star className="w-6 h-6 sm:w-8 sm:h-8 text-white mb-2 sm:mb-4 mx-auto" />
            <h3 className="text-sm sm:text-lg font-semibold text-white mb-2">Expert Reviews</h3>
            <p className="text-xs sm:text-sm text-white/70">
              Verified community feedback and insights
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <button className="w-full sm:w-auto bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-md font-semibold text-sm sm:text-lg hover:bg-gray-100 transition-colors shadow-lg">
            Explore Deals
          </button>
          <button className="w-full sm:w-auto bg-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md font-semibold text-sm sm:text-lg hover:bg-white/30 transition-colors border border-white/30">
            View Bundles
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero