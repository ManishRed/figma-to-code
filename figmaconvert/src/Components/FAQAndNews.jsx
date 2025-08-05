
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

export default function FAQAndNews() {
  const [openFAQ, setOpenFAQ] = useState(0) 

  const faqData = [
    {
      question: "What is Webflow and why is it the best website builder?",
      answer:
        "Vitae congue eu consequat ac felis placerat vestibulum lectus mauris ultrices. Cursus sit amet dictum sit amet justo donec enim diam porttitor lacus luctus accumsan tortor posuere.",
    },
    {
      question: "What is your favorite template from BRIX Templates?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      question: "How do you clone a template from the Showcase?",
      answer:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      question: "Why is BRIX Templates the best Webflow agency?",
      answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
    {
      question: "When was Webflow officially launched?",
      answer:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
    {
      question: "How do you integrate Jetboost with Webflow?",
      answer: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
  ]

  const newsData = [
    {
      id: 1,
      image: "/business-meeting-1.jpg",
      title: "Surviving through tough times as a first time SaaS...",
      description:
        "Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in",
      category: "BUSINESS",
      date: "Oct 3",
      readTime: "7 min read",
    },
    {
      id: 2,
      image: "/business-meeting-2.jpg",
      title: "SaaS customer development and no-code prototypes",
      description:
        "Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in",
      category: "MARKETING",
      date: "Oct 3",
      readTime: "7 min read",
    },
    {
      id: 3,
      image: "/business-meeting-3.jpg",
      title: "Highnote Emerges from Stealth with $54 Million in...",
      description:
        "Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in",
      category: "ANALYTICS",
      date: "Oct 3",
      readTime: "7 min read",
    },
  ]

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index)
  }

  return (
    <div className="min-h-screen">
      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* FAQ Header */}
          <div className="text-center mb-12">
            <div className="text-orange-500 text-sm font-medium mb-2">???</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions (FAQs)</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Got questions? We've got answers! Find solutions to common queries about our services, processes, and
              technology.
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-4">
              {faqData.slice(0, 3).map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className={`font-medium ${openFAQ === index ? "text-blue-600" : "text-gray-900"}`}>
                      {faq.question}
                    </span>
                    {openFAQ === index ? (
                      <Minus className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFAQ === index && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {faqData.slice(3, 6).map((faq, index) => (
                <div key={index + 3} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => toggleFAQ(index + 3)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  >
                    <span className={`font-medium ${openFAQ === index + 3 ? "text-blue-600" : "text-gray-900"}`}>
                      {faq.question}
                    </span>
                    {openFAQ === index + 3 ? (
                      <Minus className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFAQ === index + 3 && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News & Updates Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* News Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">News & Updates</h2>
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gray-200">
                  <img
                    src={`/placeholder.svg?height=200&width=350&query=business meeting professional office`}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        article.category === "BUSINESS"
                          ? "bg-blue-100 text-blue-800"
                          : article.category === "MARKETING"
                            ? "bg-green-100 text-green-800"
                            : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {article.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{article.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <span>{article.date}</span>
                    <span className="mx-2">•</span>
                    <span>{article.readTime}</span>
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
