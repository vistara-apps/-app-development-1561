import React, { useState } from 'react'
import { Search, Bell, Menu, X, Bookmark } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [notifications] = useState(3)

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">SaaS Savvy</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 ml-8">
              <a href="#deals" className="text-gray-700 hover:text-primary transition-colors">Deals</a>
              <a href="#bundles" className="text-gray-700 hover:text-primary transition-colors">Bundles</a>
              <a href="#experts" className="text-gray-700 hover:text-primary transition-colors">Expert Picks</a>
              <a href="#categories" className="text-gray-700 hover:text-primary transition-colors">Categories</a>
            </nav>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for SaaS tools..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon - Mobile */}
            <button className="md:hidden p-2 text-gray-700 hover:text-primary">
              <Search className="h-5 w-5" />
            </button>

            {/* Notifications */}
            <button className="relative p-2 text-gray-700 hover:text-primary">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            {/* Saved Deals */}
            <button className="p-2 text-gray-700 hover:text-primary">
              <Bookmark className="h-5 w-5" />
            </button>

            {/* Sign In Button */}
            <button className="hidden sm:block btn-primary">
              Sign In
            </button>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for SaaS tools..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2">
                <a href="#deals" className="block py-2 text-gray-700 hover:text-primary">Deals</a>
                <a href="#bundles" className="block py-2 text-gray-700 hover:text-primary">Bundles</a>
                <a href="#experts" className="block py-2 text-gray-700 hover:text-primary">Expert Picks</a>
                <a href="#categories" className="block py-2 text-gray-700 hover:text-primary">Categories</a>
              </nav>

              {/* Mobile Sign In */}
              <button className="w-full btn-primary">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header