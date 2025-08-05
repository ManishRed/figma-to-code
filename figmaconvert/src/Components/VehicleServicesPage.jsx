import { Car, Truck, Bus, Search, Clipboard, Package, Box } from "lucide-react"
import React from 'react'

export default function VehicleServicesPage() {
  const vehicleTypes = [
    {
      icon: <Car className="w-6 h-6 text-white" />,
      title: "Hatchbacks & Sedans",
      description: "Ideal for individual pickups, senior staff, or compact city routes.",
    },
    {
      icon: <Truck className="w-6 h-6 text-white" />,
      title: "MUVs & SUVs",
      description: "Spacious, comfortable, and perfect for small teams or mid-range commutes.",
    },
    {
      icon: <Bus className="w-6 h-6 text-white" />,
      title: "Mini & Large Tempo Travelers",
      description: "Best suited for shift-based staff transport and high-volume deployment.",
    },
    {
      icon: <Bus className="w-6 h-6 text-white" />,
      title: "Luxury Air-Conditioned Coaches (on request)",
      description: "Premium option for corporate events, long-distance staff movement, or executive group travel.",
    },
  ]

  const processSteps = [
    {
      step: "01",
      icon: <Search className="w-8 h-8 text-orange-500" />,
      title: "Requirement Mapping",
      description: "We understand your workforce size, shifts, routes, and security requirements.",
    },
    {
      step: "02",
      icon: <Clipboard className="w-8 h-8 text-orange-500" />,
      title: "Deployment Plan",
      description:
        "We prepare routing plans, driver assignments, and pickup/drop schedules using AI-based planning tools.",
    },
    {
      step: "03",
      icon: <Box className="w-8 h-8 text-orange-500" />,
      title: "Live Execution",
      description: "Vehicles are dispatched on time with real-time monitoring and backup protocols.",
    },
    {
      step: "04",
      icon: <Package className="w-8 h-8 text-orange-500" />,
      title: "Transparent Billing",
      description: "Automated trip logs, easy reconciliation, and centralized invoicing.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Vehicle Types Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Your Website Is Your Best Salesperson</h2>
            <p className="text-gray-600 max-w-4xl mx-auto">
              Choose from a wide range of well-maintained vehicles tailored for employee transportation across all
              business sizes and shift types.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Car Image */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden">
                <img src="\red-compact-car.png" alt="Red compact car" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Side - Vehicle Types */}
            <div className="space-y-6">
              {vehicleTypes.map((vehicle, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    {vehicle.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{vehicle.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{vehicle.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-4xl mx-auto">
              Choose from a wide range of well-maintained vehicles tailored for employee transportation across all
              business sizes and shift types.
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow relative">
                  {/* Large Step Number */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-300">{step.step}</span>
                  </div>

                  {/* Icon */}
                  <div className="mb-4">{step.icon}</div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
