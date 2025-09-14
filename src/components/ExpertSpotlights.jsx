import React from 'react'
import { Star, Quote } from 'lucide-react'
import { useDeals } from '../context/DealsContext'

const ExpertSpotlights = () => {
  const { expertSpotlights, deals } = useDeals()

  const getExpertSpotlightWithDeal = (spotlight) => {
    const deal = deals.find(d => d.id === spotlight.dealId)
    return { ...spotlight, deal }
  }

  return (
    <section id="experts" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Expert Spotlights
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Trusted insights from industry leaders who've built successful companies 
            and know which tools actually make a difference.
          </p>
        </div>

        {/* Expert Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {expertSpotlights.map(spotlight => {
            const spotlightWithDeal = getExpertSpotlightWithDeal(spotlight)
            const { expert, insight, date, deal } = spotlightWithDeal

            if (!deal) return null

            return (
              <div key={spotlight.id} className="bg-surface rounded-lg shadow-card hover:shadow-modal transition-all duration-300 overflow-hidden">
                {/* Expert Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={expert.avatar} 
                      alt={expert.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{expert.name}</h3>
                      <p className="text-primary font-medium">{expert.title}</p>
                      <p className="text-sm text-gray-500">{date}</p>
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="p-6">
                  <div className="flex items-start space-x-3">
                    <Quote className="h-6 w-6 text-primary/30 flex-shrink-0 mt-1" />
                    <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                      "{insight}"
                    </blockquote>
                  </div>
                </div>

                {/* Recommended Deal */}
                <div className="p-6 bg-gray-50 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={deal.imageUrl} 
                        alt={deal.title}
                        className="w-12 h-12 rounded-md object-cover"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{deal.title}</h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-primary">${deal.discountedPrice}</span>
                          <span className="text-sm text-gray-500 line-through">${deal.originalPrice}</span>
                          <span className="bg-red-500 text-white px-2 py-0.5 rounded text-xs font-semibold">
                            {deal.discount}% OFF
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="btn-primary">
                      View Deal
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Become Expert CTA */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Are you an industry expert?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Share your insights with our community and help startups discover the tools that matter. 
              Join our expert contributor program.
            </p>
            <button className="btn-primary">
              Become an Expert Contributor
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExpertSpotlights