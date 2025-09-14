import React, { useState } from 'react'
import { X, Bell, Clock } from 'lucide-react'

const AlertModal = ({ deal, user, onConfirm, onCancel, onSignUp }) => {
  const [email, setEmail] = useState('')

  const handleSignUp = (e) => {
    e.preventDefault()
    if (email) {
      onSignUp(email)
    }
  }

  const daysUntilExpiry = Math.ceil(
    (new Date(deal.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Set Deal Alert
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="mb-4 sm:mb-6">
            <h3 className="font-medium text-gray-900 mb-2">{deal.title}</h3>
            <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                <Clock className="w-4 h-4" />
                <span>
                  Expires in {daysUntilExpiry} day{daysUntilExpiry !== 1 ? 's' : ''} 
                  ({new Date(deal.expiryDate).toLocaleDateString()})
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-green-600">
                  ${deal.discountedPrice}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${deal.originalPrice}
                </span>
                <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-sm">
                  {Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100)}% OFF
                </span>
              </div>
            </div>
          </div>

          {user ? (
            <div>
              <p className="text-sm text-gray-600 mb-4">
                We'll send you an email reminder before this deal expires.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onConfirm}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                  Set Alert
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-600 mb-4">
                Sign up to receive email alerts for this deal.
              </p>
              <form onSubmit={handleSignUp} className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
                  >
                    Sign Up & Set Alert
                  </button>
                  <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 sm:py-3 rounded-md font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AlertModal