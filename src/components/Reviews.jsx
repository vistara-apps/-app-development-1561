import React, { useState } from 'react'
import { Star, MessageSquare, ThumbsUp, User } from 'lucide-react'

const Reviews = ({ reviews, deals, user }) => {
  const [selectedDeal, setSelectedDeal] = useState('')
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' })
  const [showReviewForm, setShowReviewForm] = useState(false)

  const filteredReviews = selectedDeal 
    ? reviews.filter(review => review.dealId === selectedDeal)
    : reviews

  const handleSubmitReview = (e) => {
    e.preventDefault()
    if (!user) {
      alert('Please sign up to leave a review')
      return
    }
    // In a real app, this would submit to an API
    console.log('Submitting review:', newReview)
    setNewReview({ rating: 5, comment: '' })
    setShowReviewForm(false)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-amber-500 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div>
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Community Reviews</h2>
        <p className="text-white/80 text-sm sm:text-lg">
          Real experiences from verified users
        </p>
      </div>

      {/* Filters and Add Review */}
      <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 border border-white/20 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1">
            <select
              value={selectedDeal}
              onChange={(e) => setSelectedDeal(e.target.value)}
              className="bg-white text-gray-900 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            >
              <option value="">All Deals</option>
              {deals.map(deal => (
                <option key={deal.dealId} value={deal.dealId}>
                  {deal.title}
                </option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="w-full sm:w-auto bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors flex items-center justify-center"
          >
            <MessageSquare className="w-4 h-4 mr-2" />
            Write Review
          </button>
        </div>

        {/* Review Form */}
        {showReviewForm && (
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/20">
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Rating
                </label>
                <div className="flex space-x-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 ${i < newReview.rating ? 'text-amber-500 fill-current' : 'text-gray-300'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Comment
                </label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  rows={3}
                  className="w-full bg-white text-gray-900 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Share your experience with this deal..."
                  required
                />
              </div>
              
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="bg-gray-500 text-white px-4 py-2 rounded-md font-medium hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4 sm:space-y-6">
        {filteredReviews.map(review => {
          const deal = deals.find(d => d.dealId === review.dealId)
          return (
            <div key={review.reviewId} className="bg-white rounded-lg shadow-card p-4 sm:p-6">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-900">Anonymous User</h4>
                      {deal && (
                        <p className="text-sm text-gray-600">Review for: {deal.title}</p>
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-gray-500 mt-1 sm:mt-0">
                      {new Date(review.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="flex">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-600">({review.rating}/5)</span>
                  </div>
                  
                  <p className="text-sm sm:text-base text-gray-700 mb-3">
                    {review.comment}
                  </p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span>Helpful (12)</span>
                    </button>
                    <button className="hover:text-blue-600 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 sm:p-8 border border-white/20">
            <p className="text-white/80 text-lg">No reviews found for the selected criteria.</p>
            <p className="text-white/60 text-sm mt-2">Be the first to share your experience!</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reviews