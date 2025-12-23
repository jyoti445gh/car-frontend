"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

// Car Type (matches your backend)
interface Car {
  carId: number;
  brand: string;
  model: string;
  year: number;
  seatingCapacity: number;
  fuelType: string;
  dailyRentedPrice: number;
  availabilityStatus: string;
}

export default function BookCarPage() {
  const params = useParams();
  const router = useRouter();

  console.log(params); // { id: "4" }
  const id = params.id; // "4" as string
  const carId = Number(id); // convert to number if needed


  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [openPayment, setOpenPayment] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch car details
  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:8080/cars/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // If loading
  if (loading) {
    return <p className="text-center pt-32 text-lg opacity-60">Loading...</p>;
  }

  // If car not found
  if (!car) {
    return <p className="text-center pt-32 text-lg opacity-60">Car not found</p>;
  }

  // Book Car API
  const handleBooking = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end date.");
      return;
    }

    setOpenPayment(true);
  };

  const handlePaymentConfirm = async () => {
    setPaymentLoading(true);
    const id = localStorage.getItem("userId");
    if(startDate > endDate){
      toast.error("Fix dates");
      return;
    }
    console.log({
        carId:carId,
        userId: Number(id),
        startDate,
        endDate,
        paymentMode: "Online",
      });
    
    const res = await fetch("http://localhost:8080/rent/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        carId: car.carId,
        userId: id,
        startDate,
        endDate,
        paymentMode: "Online",
      }),
    });

    const data = await res.text();
    console.log("data from backend:",data);
    
    setPaymentLoading(false);

    toast.success(data);
    router.push("/");
  };

  return (
    <div className="max-w-3xl mx-auto py-16">

      {/* Title */}
      <h1 className="text-4xl font-bold mb-8 text-center">
        Book — {car.brand} {car.model}
      </h1>

      {/* Car Details */}
      <div className="border p-6 rounded-xl shadow-lg bg-white">
        <p><b>Model:</b> {car.brand} {car.model}</p>
        <p><b>Year:</b> {car.year}</p>
        <p><b>Fuel:</b> {car.fuelType}</p>
        <p><b>Seats:</b> {car.seatingCapacity}</p>
        <p><b>Price/Day:</b> ₹{car.dailyRentedPrice}</p>

        <div className="mt-6">
          <label className="block mb-1 font-semibold">Start Date</label>
          <input
            type="date"
            className="border p-2 rounded w-full"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <label className="block mt-4 mb-1 font-semibold">End Date</label>
          <input
            type="date"
            className="border p-2 rounded w-full"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <button
            onClick={handleBooking}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg w-full"
          >
            Proceed to Payment
          </button>
        </div>
      </div>

      {/* PAYMENT POPUP */}
      {openPayment && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96">
            <h2 className="text-2xl font-bold mb-4">Payment</h2>

           <p className="mb-4">
            <b>Total Price:</b> ₹
            {(() => {
              if (!startDate || !endDate) return 0; // safety check
              const s = new Date(startDate);
              const e = new Date(endDate);
              const diff = Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)); // difference in days
              return diff * car.dailyRentedPrice;
            })()}
          </p>


            <button
              onClick={handlePaymentConfirm}
              disabled={paymentLoading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
            >
              {paymentLoading ? "Processing..." : "Confirm Payment"}
            </button>

            <button
              onClick={() => setOpenPayment(false)}
              className="w-full mt-3 bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
