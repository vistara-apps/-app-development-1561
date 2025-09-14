import React, { useState } from 'react'
import { X, Star, Clock, ExternalLink, Heart, Bell, MessageCircle } from 'lucide-react'
import { useDeals } from '../context/DealsContext'

const DealModal = ({ deal, isOpen, onClose }) => {
  const { savedDeals, alerts, saveDeal, unsaveDeal, setAlert, removeAlert } = useDeals()
  const [activeTab, setActiveTab] = useState('overview')
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })
  
  const isSaved = savedDeals.includes(deal.id)
  const hasAlert = alerts.includes(deal.id)

  if (!isOpen) return null

  const handleSave = () => {
    if (isSaved) {
      unsaveDeal(deal.id)
    } else {
      saveDeal(deal.id)
    }
  }

  const handleAlert = () => {
    if (hasAlert) {
      removeAlert(deal.id)
    } else {
      setAlert(deal.id)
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

  const mockReviews = [
    {
      id: 1,
      user: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Amazing tool! Has completely transformed our workflow. The lifetime deal is incredible value.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: 2,
      user: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=50&h=50&fit=crop&crop=face',
      rating: 4,
      comment: 'Great software, though there was a slight learning curve. Support team is very responsive.',
      date: '2024-01-08',
      verified: true
    }
  ]

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-modal transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          {/* Header */}
          <div className="relative">
            <img 
              src={deal.imageUrl} 
              alt={deal.title}
              className="w-full h-64 object-cover"
            />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Discount Badge */}
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-md font-semibold">
              {deal.discount}% OFF
            </div>

            {/* Expiry Badge */}
            <div className="absolute bottom-4 left-4 bg-black/75 text-white px-3 py-1 rounded-md text-sm flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{formatDate(deal.expiryDate)}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Deal Info */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                    {deal.category}
                  </span>
                  <span className="text-sm text-gray-500">{deal.provider}</span>
                </div>
                
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  {deal.title}
                </h1>
                
                <p className="text-gray-600 mb-4">{deal.description}</p>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-medium">{deal.rating}</span>
                    <span className="text-gray-500">({deal.reviews} reviews)</span>
                  </div>
                </div>
              </div>

              {/* Pricing & Actions */}
              <div className="bg-gray-50 rounded-lg p-6 sm:ml-6 sm:min-w-80">
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-3xl font-bold text-gray-900">${deal.discountedPrice}</span>
                    <span className="text-lg text-gray-500 line-through">${deal.originalPrice}</span>
                  </div>
                  <p className="text-green-600 font-semibold">Save ${deal.originalPrice - deal.discountedPrice}</p>
                </div>

                <div className="space-y-3">
                  <button 
                    className="w-full bg-primary text-white py-3 px-6 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                    onClick={() => window.open(deal.affiliate_url, '_blank')}
                  >
                    <span>Get Deal Now</span>
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleSave}
                      className={`flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                        isSaved 
                          ? 'bg-red-500 text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                    
                    <button
                      onClick={handleAlert}
                      className={`flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                        hasAlert 
                          ? 'bg-accent text-white' 
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <Bell className="h-4 w-4" />
                      <span>{hasAlert ? 'Alert Set' : 'Set Alert'}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">Verified deal • 30-day guarantee</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                {['overview', 'reviews', 'details'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab
                        ? 'border-primary text-primary'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="min-h-64">
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">What's Included</h3>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Full access to premium features</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Priority customer support</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Regular updates and new features</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Team collaboration tools</span>
                    </li>
                  </ul>

                  <h3 className="text-lg font-semibold mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {deal.tags.map((tag, index) => (
                      <span 
                        key={index} 
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold">User Reviews</h3>
                    <button className="flex items-center space-x-2 btn-secondary">
                      <MessageCircle className="h-4 w-4" />
                      <span>Write Review</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {mockReviews.map(review => (
                      <div key={review.id} className="border-b border-gray-200 pb-6">
                        <div className="flex items-start space-x-4">
                          <img 
                            src={review.avatar} 
                            alt={review.user}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="font-medium">{review.user}</span>
                              {review.verified && (
                                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-medium">
                                  Verified Purchase
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center space-x-2 mb-2">
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <Star 
                                    key={i} 
                                    className={`h-4 w-4 ${
                                      i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                    }`} 
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-gray-500">{review.date}</span>
                            </div>
                            
                            <p className="text-gray-700">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'details' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Deal Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Provider Information</h4>
                      <p className="text-gray-600 mb-4">Company: {deal.provider}</p>
                      <p className="text-gray-600 mb-4">Category: {deal.category}</p>
                      <p className="text-gray-600">Founded: 2019</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Deal Terms</h4>
                      <p className="text-gray-600 mb-4">Expires: {deal.expiryDate}</p>
                      <p className="text-gray-600 mb-4">Refund Policy: 30 days</p>
                      <p className="text-gray-600">Usage: Commercial allowed</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DealModal