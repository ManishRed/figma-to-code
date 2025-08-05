import React from "react"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Twitter, Facebook, Linkedin, Phone, Mail, ChevronDown } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
    const navigate = useNavigate(); 


  const handleSubmit =async (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData);
    try {
       await axios.post("http://localhost:5000/contact", formData);
      alert("Form submitted successfully!");
      navigate("/contactspage");
    } catch (error) {
      error("Error submitting form:", error);
      alert("Something went wrong.");
    }
  }

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      {/* Main content */}
      <div className="w-full mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Info Section */}
        <div  className="pl-20">
          <h2 className="text-4xl font-bold mb-8">Let’s Talk</h2>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Email</h3>
            <p className="text-gray-700 mt-2">bookings@entrex.in</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold">Socials</h3>
            <div className="flex flex-col gap-2 mt-2">
              <a href="#" className="text-gray-700 hover:text-black">Instagram</a>
              <a href="#" className="text-gray-700 hover:text-black">Twitter</a>
              <a href="#" className="text-gray-700 hover:text-black">Facebook</a>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-900">Name</label>
            <input type="text" className="mt-1 block w-full border border-gray-300 rounded-sm px-3 py-2"
            name="name"
                  placeholder="name"
                  value={formData.name}
                  onChange={handleInputChange}  />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900">Email</label>
            <input type="email" className="mt-1 block w-full border border-gray-300 rounded-sm px-3 py-2" 
                        name="email"
                  placeholder="email"
                  value={formData.email}
                  onChange={handleInputChange}/>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900">What service are you interested in</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-sm px-3 py-2" name="service"
                  placeholder="service"
                  value={formData.service}
                  onChange={handleInputChange}>
              <option>Select project type</option>
              <option value="executive-chauffeur">Executive Chauffeur Services</option>
                      <option value="airport-transfers">Airport Transfers</option>
                      <option value="employee-commute">Employee Commute Programs</option>
                      <option value="expat-handling">Expat & Guest Handling</option>
                      <option value="billing-reports">Centralized Billing & MIS Reports</option>
                      <option value="app-booking">App-Based Booking & Trip Management</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900">Budget</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-sm px-3 py-2"
             name="budget"
                  placeholder="budget"
                  value={formData.budget}
                  onChange={handleInputChange} >
              <option>Select project budget</option>
              <option value="under-50k">Under ₹50,000</option>
                      <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                      <option value="1l-5l">₹1,00,000 - ₹5,00,000</option>
                      <option value="5l-10l">₹5,00,000 - ₹10,00,000</option>
                      <option value="above-10l">Above ₹10,00,000</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900">Message</label>
            <textarea rows="4" className="mt-1 block w-full border border-gray-300 rounded-sm px-3 py-2"
            name="message"
                placeholder="message"
                value={formData.message}
                onChange={handleInputChange}></textarea>
          </div>

          <button type="submit"  id="myButton "className="w-full bg-black  py-3 text-center hover:bg-gray-800">
            Submit
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-600">
          
          {/* Company Info */}
          <div>
            <img src="/entrex-logo.png" alt="Entrex" className="h-10 mb-4" />
            <p>We are one of the leading Travel operators in South India with our registered office at Madipakkam, Chennai. We serve leading corporate clients in Chennai and Bangalore regions.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-2">Company</h4>
            <ul className="space-y-1">
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Compliance Control</a></li>
              <li><a href="#">Security Control</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Tours</h4>
            <ul className="space-y-1">
              <li><a href="#">Sales software</a></li>
              <li><a href="#">Features</a></li>
              <li><a href="#">Privacy and security</a></li>
              <li><a href="#">Marketplace</a></li>
              <li><a href="#">Status</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p>ASK Towers 1st floor, 183-184, 3rd Main Rd, Sri Sai Nagar, Thoraipakkam, Tamil Nadu 600096</p>
            <p className="mt-2 flex items-center gap-2">📧 bookings@entrex.in</p>
            <p className="mt-2 flex items-center gap-2">📞 +91 44 4953 0055</p>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 text-center text-xs text-gray-500">
          <p>Copyright © 2025 Entrex. All Rights Reserved.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  

  )
}
