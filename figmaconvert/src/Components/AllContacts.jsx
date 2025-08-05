import React, { useEffect, useState } from "react"
import axios from "axios"

export default function AllContacts() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/contactspage")
        setContacts(res.data)
      } catch (err) {
        console.error("Failed to fetch contacts:", err)
      }
    }

    fetchContacts()
  }, [])

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="max-w-2xl w-full bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">All Contact Submissions</h2>
        {contacts.length === 0 ? (
          <p className="text-center text-gray-500">No contacts submitted yet.</p>
        ) : (
          <ul className="space-y-4">
            {contacts.map((contact, idx) => (
              <li key={idx} className="border border-gray-200 p-4 rounded shadow-sm">
                <p><strong>Name:</strong> {contact.name}</p>
                <p><strong>Email:</strong> {contact.email}</p>
                <p><strong>Service:</strong> {contact.service}</p>
                <p><strong>Budget:</strong> {contact.budget}</p>
                <p><strong>Message:</strong> {contact.message}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
