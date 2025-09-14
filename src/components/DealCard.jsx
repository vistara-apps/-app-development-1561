import React from 'react'
import { Clock, Star, ExternalLink, Bell } from 'lucide-react'

const DealCard = ({ deal, variant = 'default', onSetAlert, user }) => {
  const discount = Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100)
  
  const handleAlertClick = (e) => {
    e.stopPropagation()
    if (onSetAlert) {
      onSetAlert(deal)
    }
  }

  const cardClasses = {
    default: 'bg-white rounded-lg shadow-card p-4 sm:p-6 hover:shadow-modal transition-shadow',
    compact: 'bg-white rounded-md shadow-card p-3 sm:p-4 hover:shadow-modal transition-shadow',
    featured: 'bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-card p-4 sm:p-6 border-2 border-blue-200 hover:shadow-modal transition-all'
  }

  return (
    <div className={cardClasses[variant]}>
      <div className="flex flex-col sm:flex-row justify-between items-start mb-3 sm:mb-4">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-sm">
              {deal.category}
            </span>
            <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-sm">
              {discount}% OFF
            </span>
          </div>
          
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
            {deal.title}
          </h3>
          
          <p className="text-sm sm:text-base text-gray-600 mb-3 line-clamp-2">
            {deal.description}
          </p>
        </div>
        
        {deal.imageUrl && (
          <div className="w-full sm:w-16 sm:h-16 mb-3 sm:mb-0 sm:ml-4">
            <img 
              src={deal.imageUrl} 
              alt={deal.title}
              className="w-full h-32 sm:w-16 sm:h-16 object-cover rounded-md"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg sm:text-xl font-bold text-green-600">
              ${deal.discountedPrice}
            </span>
            <span className="text-sm sm:text-base text-gray-500 line-through">
              ${deal.originalPrice}
            </span>
          </div>
          
          <div className="flex items-center text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm ml-1">4.5</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <div className="flex items-center text-xs sm:text-sm text-gray-500">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            <span>Expires {new Date(deal.expiryDate).toLocaleDateString()}</span>
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleAlertClick}
              className="flex items-center justify-center bg-gray-100 text-gray-700 px-3 py-2 rounded-md text-xs sm:text-sm font-medium hover:bg-gray-200 transition-colors flex-1 sm:flex-none"
            >
              <Bell className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              Alert
            </button>
            
            <a
              href={deal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-blue-600 text-white px-3 py-2 rounded-md text-xs sm:text-sm font-medium hover:bg-blue-700 transition-colors flex-1 sm:flex-none"
            >
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
              Get Deal
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DealCard