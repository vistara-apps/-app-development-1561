import React, { createContext, useContext, useState } from 'react'

const DealsContext = createContext()

export const useDeals = () => {
  const context = useContext(DealsContext)
  if (!context) {
    throw new Error('useDeals must be used within a DealsProvider')
  }
  return context
}

// Mock data
const mockDeals = [
  {
    id: 1,
    title: 'Notion Pro Lifetime Deal',
    description: 'All-in-one workspace for notes, docs, and collaboration',
    originalPrice: 240,
    discountedPrice: 49,
    discount: 80,
    category: 'Productivity',
    provider: 'Notion',
    expiryDate: '2024-02-15',
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 124,
    tags: ['Popular', 'Lifetime'],
    affiliate_url: '#'
  },
  {
    id: 2,
    title: 'Figma Pro Annual - 50% Off',
    description: 'Professional design tool for teams and collaboration',
    originalPrice: 144,
    discountedPrice: 72,
    discount: 50,
    category: 'Design',
    provider: 'Figma',
    expiryDate: '2024-01-30',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 89,
    tags: ['Team', 'Annual'],
    affiliate_url: '#'
  },
  {
    id: 3,
    title: 'Stripe Atlas Startup Kit',
    description: 'Everything you need to incorporate and start your business',
    originalPrice: 500,
    discountedPrice: 299,
    discount: 40,
    category: 'Business',
    provider: 'Stripe',
    expiryDate: '2024-02-28',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 56,
    tags: ['Startup', 'Legal'],
    affiliate_url: '#'
  },
  {
    id: 4,
    title: 'Airtable Pro - 3 Months Free',
    description: 'Database and project management platform',
    originalPrice: 60,
    discountedPrice: 0,
    discount: 100,
    category: 'Database',
    provider: 'Airtable',
    expiryDate: '2024-01-25',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 78,
    tags: ['Free Trial', 'Database'],
    affiliate_url: '#'
  }
]

const mockBundles = [
  {
    id: 1,
    name: 'AI Content Creation Starter Pack',
    description: 'Essential AI tools for content creators and marketers',
    includedDeals: [1, 2],
    totalValue: 384,
    bundlePrice: 149,
    savings: 235,
    discount: 61,
    category: 'AI & Content'
  },
  {
    id: 2,
    name: 'DevOps Essentials Bundle',
    description: 'Complete toolkit for modern development workflows',
    includedDeals: [3, 4],
    totalValue: 560,
    bundlePrice: 199,
    savings: 361,
    discount: 64,
    category: 'Development'
  }
]

const mockExpertSpotlights = [
  {
    id: 1,
    dealId: 1,
    expert: {
      name: 'Sarah Chen',
      title: 'Y Combinator Partner',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1ad?w=100&h=100&fit=crop&crop=face'
    },
    insight: 'Notion has completely transformed how our portfolio companies organize their operations. This lifetime deal is a steal.',
    date: '2024-01-15'
  },
  {
    id: 2,
    dealId: 2,
    expert: {
      name: 'Mike Rodriguez',
      title: 'Design Lead at Stripe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    },
    insight: 'Figma Pro is essential for any serious design team. The collaboration features alone justify the investment.',
    date: '2024-01-14'
  }
]

export const DealsProvider = ({ children }) => {
  const [deals] = useState(mockDeals)
  const [bundles] = useState(mockBundles)
  const [expertSpotlights] = useState(mockExpertSpotlights)
  const [savedDeals, setSavedDeals] = useState([])
  const [alerts, setAlerts] = useState([])

  const saveDeal = (dealId) => {
    setSavedDeals(prev => [...prev, dealId])
  }

  const unsaveDeal = (dealId) => {
    setSavedDeals(prev => prev.filter(id => id !== dealId))
  }

  const setAlert = (dealId) => {
    setAlerts(prev => [...prev, dealId])
  }

  const removeAlert = (dealId) => {
    setAlerts(prev => prev.filter(id => id !== dealId))
  }

  return (
    <DealsContext.Provider value={{
      deals,
      bundles,
      expertSpotlights,
      savedDeals,
      alerts,
      saveDeal,
      unsaveDeal,
      setAlert,
      removeAlert
    }}>
      {children}
    </DealsContext.Provider>
  )
}