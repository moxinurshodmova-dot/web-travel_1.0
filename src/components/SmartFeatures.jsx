import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { FiBell, FiMap, FiMail } from 'react-icons/fi'

const SmartFeatures = () => {
  const { register, handleSubmit } = useForm()
  const [subscribed, setSubscribed] = useState(false)

  const onSubscribe = (data) => {
    console.log('Email subscription:', data.email)
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Price Alert Subscription */}
        <div className="bg-gradient-to-r from-sky-blue to-sky-blue-dark rounded-2xl p-8 md:p-12 mb-16 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
              <FiBell className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Never Miss a Deal
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              Get notified when prices drop for your favorite routes. Set up alerts and save big!
            </p>
            <form onSubmit={handleSubmit(onSubscribe)} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <div className="flex-1 relative">
                <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  {...register('email', { required: true })}
                  className="w-full pl-12 pr-4 py-4 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-coral text-white px-8 py-4 rounded-lg font-semibold hover:bg-coral-dark transition-colors whitespace-nowrap"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe for Price Alerts'}
              </button>
            </form>
          </div>
        </div>

        {/* Interactive Map Section */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-blue rounded-full text-white mb-6">
              <FiMap className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
              Explore Global Deals
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
              See current flight prices from your location to destinations worldwide
            </p>
            <p className="text-sm text-gray-500 italic">
              Prices update in real-time. Click any pin to view details.
            </p>
          </div>

          {/* Map Visualization */}
          <div className="relative bg-white rounded-xl overflow-hidden shadow-lg h-96 md:h-[500px]">
            {/* Placeholder for map - In production, integrate with Mapbox GL or similar */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-blue-light via-sky-blue to-sky-blue-dark flex items-center justify-center">
              <div className="text-center text-white">
                <FiMap className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-heading font-semibold mb-2">Interactive World Map</p>
                <p className="text-white/80 max-w-md mx-auto">
                  This section would display an interactive map with flight price pins.
                  Integrate with Mapbox GL or Google Maps API for full functionality.
                </p>
              </div>
            </div>

            {/* Sample Price Pins (conceptual) */}
            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-coral rounded-full animate-pulse shadow-lg">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-3 py-1 rounded-lg shadow-md text-sm font-medium whitespace-nowrap">
                Paris: $299
              </div>
            </div>
            <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-coral rounded-full animate-pulse shadow-lg">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-3 py-1 rounded-lg shadow-md text-sm font-medium whitespace-nowrap">
                Tokyo: $599
              </div>
            </div>
            <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-coral rounded-full animate-pulse shadow-lg">
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-3 py-1 rounded-lg shadow-md text-sm font-medium whitespace-nowrap">
                Sydney: $699
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SmartFeatures
