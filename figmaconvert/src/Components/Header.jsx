
import { useState } from "react"
import { Shield, Check, ChevronDown } from "lucide-react"
import { useNavigate } from "react-router-dom"
import axios from "axios"


export default function Header() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    date: "",
    time: "",
    adults: "",
    children: "",
    message: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleReset = () => {
    setFormData({
      fullName: "",
      phoneNumber: "",
      email: "",
      date: "",
      time: "",
      adults: "",
      children: "",
      message: "",
    })
  }
  const navigate = useNavigate(); 


  const handleSubmit = async (e) => {
   e.preventDefault();
   console.log("Form submitted:", formData);
    try {
      await axios.post('http://localhost:5000/', formData);
      navigate('/booking');
    } catch (err) {
      alert('Error submitting form');
    }
  }

  return (
    <div className="min-h-screen ">
      {/* Header */}
      <header className="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                  </div>
                </div>
                <span className="text-2xl font-bold text-gray-900">Entrex</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-black-700 hover:text-gray-500 font-medium">
                About Us
              </a>
              <div className="relative group">
  <a href="#" className="text-black hover:text-gray-900 font-medium">
    Services
  </a>
  
  {/* Mega Menu */}
  <div className="absolute left-0 mt-2 w-[600px] p-6 bg-white shadow-xl border border-gray-200 rounded-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2 transition-all duration-300 z-50 invisible group-hover:visible">
    <div className="grid grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-bold mb-2 text-gray-700">Employee Transport</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><a href="#">Shuttle Services</a></li>
          <li><a href="#">Corporate Rentals</a></li>
          <li><a href="#">Daily Commute</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-sm font-bold mb-2 text-gray-700">Other Services</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li><a href="#">Luxury Cars</a></li>
          <li><a href="#">Airport Transfers</a></li>
          <li><a href="#">Event Transport</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>

              <a href="#" className="text-black-700 hover:text-gray-900 font-medium">
                Tour Packages
              </a>
              <a href="#" className="text-black-700 hover:text-gray-900 font-medium">
                Luxury Car Rentals
              </a>
              <a href="#" className="text-black-700 hover:text-gray-900 font-medium">
                Clients
              </a>
              <a href="#" className="text-black-700 hover:text-gray-900 font-medium">
                Contact Us
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Shield Icon */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center">
                  <Shield className="w-10 h-10 text-white" />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Tag */}
            <div>
              <p className="text-red-500 text-left font-semibold text-sm tracking-wide uppercase">
                EMPLOYEE TRANSPORTATION SERVICES
              </p>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-4xl lg:text-5xl text-left font-bold text-gray-900 leading-tight">
                Seamless, Safe, and Smart Commute Solutions for Your Workforce
              </h1>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed text-left">
                <strong>ENTREX</strong> delivers tech-enabled employee transport solutions that ensure your workforce
                arrives on time
              </p>
              <p className="text-lg text-gray-700 text-left leading-relaxed">— safely, reliably, and at scale.</p>
            </div>
          </div>

          {/* Right Content - Booking Form */}
          <div className="bg-white rounded-3xl border-2 border-orange-200 p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400 mb-6 text-center">Book Your Ride Instantly</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                />
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />

              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <select
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Select Date</option>
                    <option value="today">Today</option>
                    <option value="tomorrow">Tomorrow</option>
                    <option value="custom">Custom Date</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                <div className="relative">
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Select Time</option>
                    <option value="morning">Morning (6-12 PM)</option>
                    <option value="afternoon">Afternoon (12-6 PM)</option>
                    <option value="evening">Evening (6-10 PM)</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Adults and Children */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <select
                    name="adults"
                    value={formData.adults}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Adults</option>
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4+">4+ Adults</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                <div className="relative">
                  <select
                    name="children"
                    value={formData.children}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none appearance-none bg-white"
                  >
                    <option value="">Children</option>
                    <option value="0">No Children</option>
                    <option value="1">1 Child</option>
                    <option value="2">2 Children</option>
                    <option value="3+">3+ Children</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Message */}
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
              />

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-fullfont-semibold  hover:bg-gray-50 transition-colors"
                >
                  RESET
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-colors"
                >
                  LET'S BOOK NOW
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
