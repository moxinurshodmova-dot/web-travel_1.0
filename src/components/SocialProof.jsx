import React from 'react'
import { FiStar } from 'react-icons/fi'

const SocialProof = () => {
  const testimonials = [
    {
      id: 1,
      text: "TravelEase saved me over $300 on my trip to Paris. The booking process was seamless!",
      author: "Sarah M.",
      role: "Verified Traveler",
      rating: 5
    },
    {
      id: 2,
      text: "Best travel site I've used. No hidden fees and great customer service.",
      author: "Michael T.",
      role: "Verified Traveler",
      rating: 5
    },
    {
      id: 3,
      text: "Found amazing deals on flights and hotels. Highly recommend!",
      author: "Emily R.",
      role: "Verified Traveler",
      rating: 5
    },
    {
      id: 4,
      text: "The price alerts feature helped me save big on my dream vacation to Bali!",
      author: "David K.",
      role: "Verified Traveler",
      rating: 5
    }
  ]

  const partnerAirlines = [
    { name: "Airline 1", logo: "✈️" },
    { name: "Airline 2", logo: "✈️" },
    { name: "Airline 3", logo: "✈️" },
    { name: "Airline 4", logo: "✈️" },
    { name: "Airline 5", logo: "✈️" },
    { name: "Airline 6", logo: "✈️" }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-4">
              Loved by Travelers Worldwide
            </h2>
            <p className="text-lg text-gray-600">
              See what our customers have to say about their experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partner Airlines */}
        <div className="border-t border-gray-200 pt-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-gray-900 mb-4">
              Trusted by Leading Airlines Worldwide
            </h3>
            <p className="text-gray-600">
              We partner with major airlines to bring you the best deals
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partnerAirlines.map((airline, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{airline.logo}</div>
                  <p className="text-sm text-gray-600 font-medium">{airline.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SocialProof
