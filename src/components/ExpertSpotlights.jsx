import React from 'react'
import { User, Star, ExternalLink } from 'lucide-react'

const ExpertSpotlights = ({ spotlights }) => {
  return (
    <div>
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Expert Spotlights</h2>
        <p className="text-white/80 text-sm sm:text-lg">
          Deals personally tested and endorsed by experienced founders
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {spotlights.map(spotlight => (
          <div key={spotlight.id} className="bg-white rounded-lg shadow-card p-4 sm:p-6 hover:shadow-modal transition-shadow">
            <div className="flex items-start space-x-3 sm:space-x-4 mb-4">
              <div className="bg-blue-100 p-2 sm:p-3 rounded-full">
                <User className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                    {spotlight.expertName}
                  </h3>
                  <span className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">
                    {spotlight.date}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{spotlight.expertise}</p>
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
                "{spotlight.dealTitle}"
              </h4>
              <p className="text-sm sm:text-base text-gray-700 mb-3">
                {spotlight.recommendation}
              </p>
              
              <div className="flex items-center space-x-4 mb-3">
                <div className="flex items-center">
                  <span className="text-lg font-bold text-green-600">
                    ${spotlight.discountedPrice}
                  </span>
                  <span className="text-sm text-gray-500 line-through ml-2">
                    ${spotlight.originalPrice}
                  </span>
                </div>
                
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm ml-1">{spotlight.rating}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button className="flex-1 bg-blue-600 text-white px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center">
                <ExternalLink className="w-4 h-4 mr-2" />
                Get Deal
              </button>
              <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-gray-200 transition-colors">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpertSpotlights