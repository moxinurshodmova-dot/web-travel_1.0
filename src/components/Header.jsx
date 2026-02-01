import React, { useState } from 'react'
import { FiMenu, FiX, FiGlobe, FiDollarSign } from 'react-icons/fi'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currency, setCurrency] = useState('USD')
  const [language, setLanguage] = useState('EN')

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-custom shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-sky-blue">
              TravelEase
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#flights" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
             Parvozlar
            </a>
            <a href="#hotels" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
              Hotels
            </a>
            <a href="#car-rental" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
              Car Rental
            </a>
            <a href="#packages" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
              Packages
            </a>
          </nav>

          {/* Right Side - Currency, Language, Sign In */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Currency Selector */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-sky-blue transition-colors">
                <FiDollarSign className="w-5 h-5" />
                <span className="font-medium">{currency}</span>
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <button onClick={() => setCurrency('USD')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-lg">
                  USD
                </button>
                <button onClick={() => setCurrency('EUR')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                  EUR
                </button>
                <button onClick={() => setCurrency('GBP')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-b-lg">
                  GBP
                </button>
              </div>
            </div>

            {/* Language Selector */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-sky-blue transition-colors">
                <FiGlobe className="w-5 h-5" />
                <span className="font-medium">{language}</span>
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <button onClick={() => setLanguage('EN')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-lg">
                  English
                </button>
                <button onClick={() => setLanguage('ES')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                  Español
                </button>
                <button onClick={() => setLanguage('FR')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 rounded-b-lg">
                  Français
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button className="bg-coral text-white px-6 py-2 rounded-lg font-medium hover:bg-coral-dark transition-colors">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-sky-blue"
          >
            {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#flights" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
                Flights
              </a>
              <a href="#hotels" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
                Hotels
              </a>
              <a href="#car-rental" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
                Car Rental
              </a>
              <a href="#packages" className="text-gray-700 hover:text-sky-blue transition-colors font-medium">
                Packages
              </a>
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="EN">EN</option>
                  <option value="ES">ES</option>
                  <option value="FR">FR</option>
                </select>
                <button className="bg-coral text-white px-4 py-2 rounded-lg font-medium hover:bg-coral-dark transition-colors">
                  Sign In
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
