import React from 'react'
import BundleCard from './BundleCard'

const Bundles = ({ bundles }) => {
  return (
    <div>
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Curated Bundles</h2>
        <p className="text-white/80 text-sm sm:text-lg">
          Pre-vetted tool collections tailored for specific startup functions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {bundles.map(bundle => (
          <BundleCard key={bundle.bundleId} bundle={bundle} />
        ))}
      </div>
    </div>
  )
}

export default Bundles