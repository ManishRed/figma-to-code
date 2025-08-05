

import {
  Monitor,
  Headphones,
  Heart,
  Factory,
  GraduationCap,
  Building2,
  Users,
  Hotel,
  MapPin,
  Landmark,
  Star,
} from "lucide-react"

export default function WhoWeServePage() {
  const serviceCategories = [
    // Top row
    [
      { icon: <Monitor className="w-8 h-8 text-white" />, title: "IT Companies", bgColor: "bg-slate-600" },
      { icon: <Headphones className="w-8 h-8 text-white" />, title: "BPO & Call Centers", bgColor: "bg-blue-500" },
      { icon: <Heart className="w-8 h-8 text-white" />, title: "Hospitals & Clinics", bgColor: "bg-red-500" },
      { icon: <Factory className="w-8 h-8 text-white" />, title: "Manufacturing Units", bgColor: "bg-orange-500" },
      {
        icon: <GraduationCap className="w-8 h-8 text-white" />,
        title: "Colleges & Universities",
        bgColor: "bg-blue-400",
      },
    ],
    // Bottom row
    [
      { icon: <Building2 className="w-8 h-8 text-white" />, title: "Business Parks", bgColor: "bg-blue-500" },
      { icon: <Users className="w-8 h-8 text-white" />, title: "Shared Workspaces", bgColor: "bg-blue-600" },
      { icon: <Hotel className="w-8 h-8 text-white" />, title: "Hotels & Hospitality", bgColor: "bg-orange-500" },
      { icon: <MapPin className="w-8 h-8 text-white" />, title: "Warehousing & Logistics", bgColor: "bg-blue-500" },
      { icon: <Landmark className="w-8 h-8 text-white" />, title: "Government & PSU", bgColor: "bg-gray-500" },
    ],
  ]

  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Reliable, courteous, and always on time. ENTREX is more than a transport provider—they're our mobility partner.",
      name: "Ramesh Iyer",
      position: "Cricket Enthusiast, Mumbai",
      avatar: "/indian-professional-man.png",
    },
    {
      id: 2,
      rating: 5,
      text: "As an expat, I felt completely at ease with ENTREX. Every ride was smooth, safe, and incredibly professional.",
      name: "Sneha Pillai",
      position: "Fitness Coach, Bangalore",
      avatar: "/indian-woman-professional.png",
    },
    {
      id: 3,
      rating: 5,
      text: "Best football I've used in a while. My entire team now orders from here — reliable and affordable.",
      name: "Arjun Khan",
      position: "School Football Coach, Delhi",
      avatar: "/indian-man-coach.png",
    },
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star key={index} className={`w-4 h-4 ${index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Who We Serve Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Who We Serve</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Every ENTREX ride comes with thoughtful in-car provisions to ensure your comfort, safety, and
              satisfaction.
            </p>
          </div>

          {/* Service Categories */}
          <div className="space-y-8">
            {serviceCategories.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {row.map((category, index) => (
                  <div key={index} className="flex flex-col items-center text-center space-y-3">
                    <div className={`w-16 h-16 ${category.bgColor} rounded-2xl flex items-center justify-center`}>
                      {category.icon}
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 leading-tight">{category.title}</h3>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-medium transition-colors">
              Book You Journey Now
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-red-500 text-white px-4 py-1 rounded-full text-sm font-medium mb-4">
              TESTIMONIALS
            </div>
            <h2 className="text-4xl font-bold text-gray-900">What Our Clients Say</h2>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                {/* Stars */}
                <div className="flex items-center space-x-1 mb-4">{renderStars(testimonial.rating)}</div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
