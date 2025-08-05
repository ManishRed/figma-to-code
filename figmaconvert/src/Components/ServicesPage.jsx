import React from 'react'

import {
  Car,
  Plane,
  Users,
  UserCheck,
  MapPin,
  Clock,
  Shield,
  Map,
  Headphones,
  BarChart3,
  DollarSign,
} from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: <Car className="w-8 h-8 text-white" />,
      iconBg: "bg-cyan-400",
      title: "Executive Chauffeur Services",
      description: "Discreet, professional chauffeurs for directors, VIPs, and senior leadership.",
    },
    {
      icon: <Plane className="w-8 h-8 text-white" />,
      iconBg: "bg-yellow-400",
      title: "Airport Transfers",
      description: "Punctual pickups and drop-offs with live flight tracking and zero waiting time.",
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      iconBg: "bg-orange-400",
      title: "Employee Commute Programs",
      description: "Safe, app-tracked transportation for staff with route optimization and rostering.",
    },
    {
      icon: <UserCheck className="w-8 h-8 text-white" />,
      iconBg: "bg-purple-400",
      title: "Expat & Guest Handling",
      description: "Hospitality-trained chauffeurs and multilingual support for global visitors and delegations.",
    },
    {
      icon: <Plane className="w-8 h-8 text-white" />,
      iconBg: "bg-blue-400",
      title: "Centralized Billing & MIS Reports",
      description: "Transparent invoicing with detailed ride history, analytics, and corporate summaries.",
    },
    {
      icon: <DollarSign className="w-8 h-8 text-white" />,
      iconBg: "bg-yellow-500",
      title: "App-Based Booking & Trip Management",
      description: "Real-time tracking, instant bookings, and secure ride monitoring via our digital platform.",
    },
  ]

  const features = [
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      iconBg: "bg-teal-500",
      title: "Real-Time GPS Tracking",
      description: "Monitor routes, driver behavior, and vehicle status through our centralized tracking system.",
    },
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      iconBg: "bg-yellow-500",
      title: "Dynamic Shift Management",
      description:
        "Auto-generated rosters based on employee shift timings, integrated with your HRMS or scheduling platform.",
    },
    {
      icon: <Shield className="w-6 h-6 text-white" />,
      iconBg: "bg-orange-500",
      title: "Verified Chauffeurs",
      description: "All drivers undergo background checks, safety training, and etiquette certification.",
    },
    {
      icon: <Map className="w-6 h-6 text-white" />,
      iconBg: "bg-blue-500",
      title: "PAN India Coverage",
      description: "Operations across Tier 1, Tier 2, and emerging metro regions — no location is out of reach.",
    },
    {
      icon: <Headphones className="w-6 h-6 text-white" />,
      iconBg: "bg-green-500",
      title: "24×7 Control Room",
      description: "Round-the-clock support for routing, rescheduling, or emergency handling.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      iconBg: "bg-blue-600",
      title: "Data-Driven Reporting",
      description:
        "MIS reports, trip logs, billing summaries, and audit trails — all available via dashboard or export.",
    },
  ]

  return (
    <div className="min-h-screen pl-8">
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Our services are designed to simplify business mobility while delivering consistent, comfortable, and
              compliant ground transportation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 ${service.iconBg} rounded-lg flex items-center justify-center mb-4`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ENTREX Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/*  Content */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Why ENTREX for
                <br />
                Employee Commute?
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="space-y-3">
                    <div className={`w-12 h-12 ${feature.iconBg} rounded-lg flex items-center justify-center`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="lg:pl-8">
              <div className="relative">
                <img
                  src="/luxury-car-woman.png"
                  alt="Professional woman in luxury car"
                  className="w-full h-auto rounded-2xl shadow-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
