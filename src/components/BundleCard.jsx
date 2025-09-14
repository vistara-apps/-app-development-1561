import React from 'react'
import { Package, ExternalLink, Star } from 'lucide-react'

const BundleCard = ({ bundle }) => {
  const { name, description, totalValue, bundlePrice, savings, discount, category } = bundle

  return (
    <div className="bg-gradient-to-br from-surface to-white rounded-lg shadow-card hover:shadow-modal transition-all duration-300 overflow-hidden group">
      {/* Header */}
      <div className="bg-primary/5 p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
              <p className="text-sm text-primary">{category}</p>
            </div>
          </div>
          
          <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {discount}% OFF
          </div>
        </div>
        
        <p className="text-gray-600 mt-3">{description}</p>
      </div>

      {/* Pricing */}
      <div className="p-6">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-4 mb-2">
            <span className="text-3xl font-bold text-gray-900">${bundlePrice}</span>
            <span className="text-lg text-gray-500 line-through">${totalValue}</span>
          </div>
          <p className="text-green-600 font-semibold">Save ${savings}</p>
        </div>

        {/* Included Tools */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Included Tools:</h4>
          <div className="space-y-2">
            {bundle.includedDeals.map((dealId, index) => (
              <div key={dealId} className="flex items-center space-x-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Premium Tool #{dealId}</span>
              </div>
            ))}
          </div>
        </div>

        {/* User Rating */}
        <div className="flex items-center justify-center space-x-2 mb-6">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
            ))}
          </div>
          <span className="text-sm text-gray-600">(4.8/5 from 42 reviews)</span>
        </div>

        {/* CTA Button */}
        <button className="w-full bg-primary text-white py-3 px-6 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 group-hover:transform group-hover:-translate-y-0.5">
          <span>Get Bundle</span>
          <ExternalLink className="h-4 w-4" />
        </button>

        {/* Trust Signals */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">30-day money-back guarantee</p>
        </div>
      </div>
    </div>
  )
}

export default BundleCard