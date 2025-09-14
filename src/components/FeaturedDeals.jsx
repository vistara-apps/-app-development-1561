import React, { useState } from 'react'
import { Filter, Search } from 'lucide-react'
import DealCard from './DealCard'

const FeaturedDeals = ({ deals, onSetAlert, user }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('discount')

  const categories = ['all', ...new Set(deals.map(deal => deal.category))]

  const filteredDeals = deals
    .filter(deal => 
      deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(deal => selectedCategory === 'all' || deal.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'discount') {
        const discountA = ((a.originalPrice - a.discountedPrice) / a.originalPrice) * 100
        const discountB = ((b.originalPrice - b.discountedPrice) / b.originalPrice) * 100
        return discountB - discountA
      }
      if (sortBy === 'expiry') {
        return new Date(a.expiryDate) - new Date(b.expiryDate)
      }
      return 0
    })

  return (
    <div>
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Featured Deals</h2>
        
        {/* Filters */}
        <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 sm:p-6 border border-white/20">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search deals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white text-gray-900 rounded-md pl-10 pr-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-white text-gray-900 rounded-md px-3 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white text-gray-900 rounded-md px-3 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              >
                <option value="discount">Best Discount</option>
                <option value="expiry">Expiring Soon</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4">
        <p className="text-white/80 text-sm sm:text-base">
          Showing {filteredDeals.length} deals
          {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        </p>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {filteredDeals.map((deal, index) => (
          <DealCard
            key={deal.dealId}
            deal={deal}
            variant={index < 2 ? 'featured' : 'default'}
            onSetAlert={onSetAlert}
            user={user}
          />
        ))}
      </div>

      {filteredDeals.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 sm:p-8 border border-white/20">
            <p className="text-white/80 text-lg">No deals found matching your criteria.</p>
            <p className="text-white/60 text-sm mt-2">Try adjusting your search or filters.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default FeaturedDeals