import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import BookingPage from './Components/BookingPage'
import Header from './Components/Header'
import ServicesPage from './Components/ServicesPage'
import ContactPage from './Components/ContactPage'
import FAQAndNews from './Components/FAQAndNews'
import VehicleServicesPage from './Components/VehicleServicesPage'
import WhoWeServePage from './Components/WhoWeServePage'
import AllContacts from './Components/AllContacts'; // ✅ <-- Import this!

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-gray-50 min-h-screen'>
      <Router>
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <ServicesPage />
              <VehicleServicesPage />
              <WhoWeServePage />
              <FAQAndNews />
              <ContactPage />
            </>
          } />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/contactspage" element={<AllContacts />} /> {/* ✅ */}
        </Routes>
      </Router>
    </div>
  )
}

export default App
