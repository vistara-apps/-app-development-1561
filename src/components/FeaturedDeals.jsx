import React, { useState } from 'react'
import { Filter, Grid, List } from 'lucide-react'
import DealCard from './DealCard'
import { useDeals } from '../context/DealsContext'

const FeaturedDeals = ({ onDealClick }) => {
  const { deals } = useDeals()
  const [filter, setFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  
  const categories = ['all', ...new Set(deals.map(deal => deal.category))]
  
  const filteredDeals = filter === 'all' 
    ? deals 
    : deals.filter(deal => deal.category === filter)

  return (
    <section id="deals" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Deals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-picked deals with verified savings and community reviews
          </p>
        </div>

        {/* Filters & Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  filter === category
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All Categories' : category}
              </button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white text-primary shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white text-primary shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors duration-200">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">More Filters</span>
            </button>
          </div>
        </div>

        {/* Deals Grid */}
        <div className={`animate-fade-in ${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
            : 'space-y-4'
        }`}>
          {filteredDeals.map(deal => (
            <DealCard 
              key={deal.id} 
              deal={deal} 
              variant={viewMode === 'list' ? 'compact' : 'default'}
              onClick={onDealClick}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Load More Deals
          </button>
        </div>
      </div>
    </section>
  )
}

export default FeaturedDeals