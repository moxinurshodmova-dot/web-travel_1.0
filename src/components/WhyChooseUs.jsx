import React from 'react'
import { FiShield, FiEye, FiHeadphones } from 'react-icons/fi'

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <FiShield className="w-12 h-12" />,
      title: "Best Price Guarantee",
      description: "We'll match any lower price you find elsewhere or refund the difference"
    },
    {
      icon: <FiEye className="w-12 h-12" />,
      title: "No Hidden Fees",
      description: "What you see is what you pay. No surprises, no extra charges at checkout"
    },
    {
      icon: <FiHeadphones className="w-12 h-12" />,
      title: "24/7 Customer Support",
      description: "Our travel experts are available around the clock to assist you"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-4">
            Why Choose TravelEase?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to making your travel experience seamless, affordable, and unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-sky-blue-light rounded-full text-sky-blue mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-gray-900 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
