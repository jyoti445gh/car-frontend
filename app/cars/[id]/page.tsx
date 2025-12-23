"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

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

export default function CarDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState<string | null>(null);

  // Check login and store userType
  useEffect(() => {
    const token = localStorage.getItem("token");
    const type = localStorage.getItem("userType");

    if (!token) {
      router.push("/signin");
      return;
    }

    setUserType(type);
  }, []);

  // Fetch car details
  useEffect(() => {
    fetch(`http://localhost:8080/cars/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!car) return;

    const confirmDelete = confirm(
      `Are you sure you want to delete ${car.brand} ${car.model}?`
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:8080/cars/${car.carId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Car deleted successfully!");
        router.push("/");
      } else {
        toast.error("Cannot delete this car. It might be rented or linked to bookings.");
      }
    } catch (error) {
      console.error(error);
     toast.error("Error deleting car.");
    }
  };

  if (loading) {
    return <p className="text-center mt-20 text-lg opacity-70">Loading...</p>;
  }

  if (!car) {
    return <p className="text-center mt-20 text-red-500">Car not found</p>;
  }

  const isAvailable =
    car.availabilityStatus === "Available" ||
    car.availabilityStatus === "AVAILABLE";

  return (
    <div className="max-w-3xl mx-auto pt-24 pb-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-6">
        {car.brand} {car.model}
      </h1>

      <div className="p-6 rounded-2xl backdrop-blur-md bg-white/20 dark:bg-black/20 border border-white/10 shadow-xl">
        <p className="text-lg mb-2"><strong>Year:</strong> {car.year}</p>
        <p className="text-lg mb-2"><strong>Seating Capacity:</strong> {car.seatingCapacity}</p>
        <p className="text-lg mb-2"><strong>Fuel Type:</strong> {car.fuelType}</p>
        <p className="text-lg mb-2"><strong>Price Per Day:</strong> ₹{car.dailyRentedPrice}</p>

        <p className="text-lg mt-4">
          <strong>Status:</strong>{" "}
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              isAvailable
                ? "bg-green-500/20 text-green-500 border border-green-500/30"
                : "bg-red-500/20 text-red-500 border border-red-500/30"
            }`}
          >
            {car.availabilityStatus}
          </span>
        </p>

        {/* Customer Book Now Button */}
        
          <button
            disabled={!isAvailable}
            className="mt-6 w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold 
                       hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            onClick={() => router.push(`/book/${car.carId}`)}
          >
            Book Now
          </button>
        

        {/* Admin Delete Button */}
    {/* Buttons Section */}
    {userType === "Admin" && (
      <div className="mt-6 flex gap-4">
        
        {/* UPDATE BUTTON */}
        <button
          disabled={!isAvailable}
          onClick={() => router.push(`/cars/update/${car.carId}`)}
          className="w-1/2 py-3 rounded-xl bg-blue-600 text-white font-semibold
                     hover:bg-blue-700 transition disabled:opacity-50"
        >
          Update Car
        </button>

        {/* DELETE BUTTON */}
        <button
          onClick={handleDelete}
          disabled={!isAvailable}
          className="w-1/2 py-3 rounded-xl bg-red-600 text-white font-semibold
                     hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Delete Car
        </button>

      </div>
    )}

      </div>
    </div>
  );
}
