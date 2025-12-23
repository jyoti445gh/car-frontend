"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, Calendar, Car, Wallet } from "lucide-react";

export default function BookingDetails() {
  const { id } = useParams(); // bookingId
  const [booking, setBooking] = useState<any>(null);

  const handleReturn = async (id: any) => {
    console.log("Booking ID:", id);

    const res = await axios.post(`http://localhost:8080/account/return/${id}`);

    if (!res.data) {
      toast.error("Error in returning the car");
      return;
    }

    toast.success("Car returned successfully");
  };

  useEffect(() => {
    axios
      .get(`http://localhost:8080/account/booking/${id}`)
      .then((res) => setBooking(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!booking) return <p className="p-6 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 flex justify-center items-start">
      <div className="max-w-3xl w-full bg-white shadow-xl border border-gray-200 rounded-2xl p-8 animate-fadeIn">
        
        {/* HEADER */}
        <div className="flex items-center gap-3 mb-6">
          <Car className="text-blue-600 w-7 h-7" />
          <h1 className="text-3xl font-bold">
            {booking.brand} {booking.model}
          </h1>
        </div>

        {/* DETAILS */}
        <div className="space-y-4 text-lg text-gray-700">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-gray-600" />
            <strong className="w-40">Booking ID:</strong> {booking.reservationId}
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-gray-600" />
            <strong className="w-40">Rental Period:</strong>{" "}
            {booking.startDate} → {booking.endDate}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-40 font-semibold">Status:</span>
            <span
              className={`px-3 py-1 rounded-full text-white text-sm ${
                booking.status === "Complete"
                  ? "bg-yellow-600"
                  : booking.status === "RETURNED"
                  ? "bg-green-600"
                  : "bg-blue-600"
              }`}
            >
              {booking.status}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-gray-600" />
            <strong className="w-40">Total Price:</strong> ₹{booking.totalPrice}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-center mt-10">
          {booking.status !== "RETURNED" && (
            <button
              onClick={() => handleReturn(booking.reservationId)}
              className="px-7 py-3 bg-gradient-to-r 
              from-green-600 to-green-700 
              text-white rounded-xl shadow-md hover:shadow-lg 
              transition-all duration-300 hover:scale-[1.03]"
            >
              Return Car
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
