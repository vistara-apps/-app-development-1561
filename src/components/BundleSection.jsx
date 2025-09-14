import React from 'react'
import BundleCard from './BundleCard'
import { useDeals } from '../context/DealsContext'

const BundleSection = () => {
  const { bundles } = useDeals()

  return (
    <section id="bundles" className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Curated Tool Bundles
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Maximize your savings with our expertly curated bundles. Get everything you need 
            for your startup journey at unbeatable prices.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">80%</div>
            <div className="text-sm text-gray-600">Average Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-sm text-gray-600">Tools Available</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">1000+</div>
            <div className="text-sm text-gray-600">Happy Customers</div>
          </div>
        </div>

        {/* Bundles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 animate-slide-up">
          {bundles.map(bundle => (
            <BundleCard key={bundle.id} bundle={bundle} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-primary/5 rounded-lg p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Need a Custom Bundle?
            </h3>
            <p className="text-gray-600 mb-6">
              Let us know your specific needs and we'll create a personalized bundle just for you.
            </p>
            <button className="btn-primary">
              Request Custom Bundle
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BundleSection