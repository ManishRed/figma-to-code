import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BookingPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get('http://localhost:5000/bookings');
      setBookings(res.data);
    };

    fetchData();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <div className="w-full max-w-3xl p-6">
    <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
      Booking Details
    </h2>

    {bookings.length === 0 ? (
      <p className="text-center text-gray-500 italic">
        No bookings available yet.
      </p>
    ) : (
      <div className="grid gap-4">
        {bookings.map((booking, idx) => (
          <div
            key={idx}
            className="bg-white p-5 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition"
          >
            <div className=" justify-between items-center mb-2">
              <div className="text-gray-600 mb-1">
               <span className="font-medium">{booking.fullName}</span>
            </div>
              <span className="text-sm text-gray-500">
                {booking.date} at {booking.time}
              </span>
            </div>
            <div className="text-gray-600 mb-1">
              📞 <span className="font-medium">{booking.phoneNumber}</span>
            </div>
            {booking.message && (
              <p className="text-gray-500 mt-2 italic">
                "{booking.message}"
              </p>
            )}
          </div>
        ))}
      </div>
    )}
  </div>
</div>

  );
};

export default BookingPage;
