import React, { useState } from 'react'
import { Heart, Clock, Star, ExternalLink, Bell } from 'lucide-react'
import { useDeals } from '../context/DealsContext'

const DealCard = ({ deal, variant = 'default', onClick }) => {
  const { savedDeals, alerts, saveDeal, unsaveDeal, setAlert, removeAlert } = useDeals()
  const [isHovered, setIsHovered] = useState(false)
  
  const isSaved = savedDeals.includes(deal.id)
  const hasAlert = alerts.includes(deal.id)
  
  const handleSave = (e) => {
    e.stopPropagation()
    if (isSaved) {
      unsaveDeal(deal.id)
    } else {
      saveDeal(deal.id)
    }
  }

  const handleAlert = (e) => {
    e.stopPropagation()
    if (hasAlert) {
      removeAlert(deal.id)
    } else {
      setAlert(deal.id)
    }
  }

  const handleClick = () => {
    if (onClick) {
      onClick(deal)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = date - now
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays <= 0) return 'Expired'
    if (diffDays === 1) return '1 day left'
    return `${diffDays} days left`
  }

  const isCompact = variant === 'compact'
  const isFeatured = variant === 'featured'

  return (
    <div 
      className={`bg-surface rounded-lg shadow-card hover:shadow-modal transition-all duration-300 cursor-pointer animate-fade-in group ${
        isFeatured ? 'ring-2 ring-primary/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Deal Image */}
      <div className="relative overflow-hidden rounded-t-lg">
        <img 
          src={deal.imageUrl} 
          alt={deal.title}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            isCompact ? 'h-32' : 'h-48'
          }`}
        />
        
        {/* Discount Badge */}
        <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
          {deal.discount}% OFF
        </div>

        {/* Save & Alert Actions */}
        <div className="absolute top-3 right-3 flex space-x-2">
          <button
            onClick={handleAlert}
            className={`p-2 rounded-full transition-all duration-200 ${
              hasAlert 
                ? 'bg-accent text-white shadow-md' 
                : 'bg-white/90 text-gray-600 hover:bg-white hover:shadow-md'
            }`}
          >
            <Bell className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleSave}
            className={`p-2 rounded-full transition-all duration-200 ${
              isSaved 
                ? 'bg-red-500 text-white shadow-md' 
                : 'bg-white/90 text-gray-600 hover:bg-white hover:shadow-md'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Expiry Badge */}
        <div className="absolute bottom-3 left-3 bg-black/75 text-white px-2 py-1 rounded-md text-xs flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>{formatDate(deal.expiryDate)}</span>
        </div>
      </div>

      {/* Deal Content */}
      <div className={`p-4 ${isCompact ? 'p-3' : 'p-6'}`}>
        {/* Category & Provider */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
            {deal.category}
          </span>
          <span className="text-xs text-gray-500">{deal.provider}</span>
        </div>

        {/* Title */}
        <h3 className={`font-semibold text-gray-900 mb-2 line-clamp-2 ${
          isCompact ? 'text-sm' : 'text-lg'
        }`}>
          {deal.title}
        </h3>

        {/* Description */}
        {!isCompact && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {deal.description}
          </p>
        )}

        {/* Rating & Reviews */}
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{deal.rating}</span>
          </div>
          <span className="text-xs text-gray-500">({deal.reviews} reviews)</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              ${deal.discountedPrice}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ${deal.originalPrice}
            </span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {deal.tags.map((tag, index) => (
            <span 
              key={index} 
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button 
          className={`w-full bg-primary text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2 ${
            isHovered ? 'transform translate-y-0' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation()
            window.open(deal.affiliate_url, '_blank')
          }}
        >
          <span>Get Deal</span>
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default DealCard