import React, { useState } from 'react'
import { Bell, Search, User, Menu, X } from 'lucide-react'
import NotificationBell from './NotificationBell'

const Header = ({ user, onSignUp, alerts }) => {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [email, setEmail] = useState('')

  const handleSignUp = (e) => {
    e.preventDefault()
    if (email) {
      onSignUp(email)
      setEmail('')
      setShowUserMenu(false)
    }
  }

  return (
    <header className="relative bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              SaaS Savvy
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
              <input
                type="text"
                placeholder="Search deals..."
                className="bg-white/20 text-white placeholder-white/60 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            
            <NotificationBell alerts={alerts} />
            
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-white/20 rounded-md px-3 py-2 text-white hover:bg-white/30 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">{user.email}</span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-modal py-2 z-50">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      My Alerts
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Preferences
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Sign Out
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors"
                >
                  Sign Up
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-modal p-4 z-50">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Join SaaS Savvy
                    </h3>
                    <form onSubmit={handleSignUp}>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                        required
                      />
                      <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                      >
                        Get Started
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-white p-2"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {showMobileMenu && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-white/20 z-40">
            <div className="px-4 py-4 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search deals..."
                  className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <NotificationBell alerts={alerts} />
                
                {user ? (
                  <span className="text-sm text-gray-700">{user.email}</span>
                ) : (
                  <form onSubmit={handleSignUp} className="flex gap-2 flex-1 ml-4">
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      required
                    />
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors text-sm"
                    >
                      Join
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header