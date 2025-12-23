"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Reservation {
  reservationId: number;
  carId: number;
  userId: number;
  brand: string;
  model: string;
  year: number;
  seatingCapacity: number;
  fuelType: string;
  dailyRentedPrice: number;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: string;
}

export default function UserReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const router = useRouter();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if(!userId){
      
      toast.error("Please login to see you bookings");
      router.push("/signin");
      return;
    }
    axios
      .get(`http://localhost:8080/account/bookings/${userId}`)
      .then((res) => setReservations(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Your Reservations
      </h1>

      {reservations.length === 0 ? (
        <p className="text-lg text-gray-600">No reservations found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reservations.map((r) => (
            <div
              key={r.reservationId}
              className="bg-white shadow-lg rounded-xl overflow-hidden"
            >
              <div className="bg-gray-200 h-40 flex items-center justify-center">
                <span className="text-gray-600">Car Image</span>
              </div>

              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-900">
                  {r.brand} {r.model}
                </h2>

                <p className="text-gray-500 text-sm">
                  {r.year} • {r.fuelType} • {r.seatingCapacity} Seats
                </p>

                <div className="mt-3">
                  <p className="text-gray-700 text-sm">
                    <strong>Reservation ID:</strong> {r.reservationId}
                  </p>

                  <p className="text-gray-700 text-sm">
                    <strong>From:</strong> {r.startDate}
                  </p>

                  <p className="text-gray-700 text-sm">
                    <strong>To:</strong> {r.endDate}
                  </p>

                  <p className="text-gray-700 text-sm mt-2">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`px-3 py-1 rounded-full text-white text-xs ${
                        r.status === "Completed"
                          ? "bg-green-600"
                          : r.status === "Cancelled"
                          ? "bg-red-600"
                          : "bg-blue-600"
                      }`}
                    >
                      {r.status}
                    </span>
                  </p>
                </div>

                {/* VIEW DETAILS BUTTON */}
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => router.push(`/bookings/${r.reservationId}`)}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    View Details
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
