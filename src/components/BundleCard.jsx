import React from 'react'
import { Package, ExternalLink, Star } from 'lucide-react'

const BundleCard = ({ bundle }) => {
  const totalSavings = bundle.includedDeals.reduce((acc, deal) => 
    acc + (deal.originalPrice - deal.discountedPrice), 0
  )

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-lg shadow-card p-4 sm:p-6 border border-blue-100 hover:shadow-modal transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 p-2 sm:p-3 rounded-lg">
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
              {bundle.name}
            </h3>
            <p className="text-sm text-gray-600">
              {bundle.includedDeals.length} tools included
            </p>
          </div>
        </div>
        
        <div className="bg-green-100 text-green-800 text-xs sm:text-sm font-bold px-2 py-1 rounded-sm">
          {bundle.discountPercentage}% Bundle Discount
        </div>
      </div>

      <p className="text-sm sm:text-base text-gray-600 mb-4 line-clamp-2">
        {bundle.description}
      </p>

      <div className="space-y-2 mb-4">
        <h4 className="text-sm font-medium text-gray-900">Included Tools:</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {bundle.includedDeals.slice(0, 4).map((deal, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-600 truncate">{deal.title}</span>
            </div>
          ))}
          {bundle.includedDeals.length > 4 && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span className="text-xs sm:text-sm text-gray-500">
                +{bundle.includedDeals.length - 4} more
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="text-center">
            <div className="text-lg sm:text-xl font-bold text-green-600">
              Save ${totalSavings}
            </div>
            <div className="text-xs sm:text-sm text-gray-500">vs individual</div>
          </div>
          
          <div className="flex items-center text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm ml-1">4.8</span>
          </div>
        </div>

        <button className="w-full sm:w-auto flex items-center justify-center bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md font-medium hover:bg-blue-700 transition-colors">
          <ExternalLink className="w-4 h-4 mr-2" />
          Get Bundle
        </button>
      </div>
    </div>
  )
}

export default BundleCard