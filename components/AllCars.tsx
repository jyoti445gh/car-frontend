"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

export default function AllCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("http://localhost:8080/cars")
      .then((res) => res.json())
      .then((data) => {
        setCars(data);
        setLoading(false);
      })
      .catch(() => {
        const dummyCars: Car[] = [
          {
            carId: 1,
            brand: "Toyota",
            model: "Innova Crysta",
            year: 2020,
            seatingCapacity: 7,
            fuelType: "Diesel",
            dailyRentedPrice: 2500,
            availabilityStatus: "Available",
          },
          {
            carId: 2,
            brand: "Hyundai",
            model: "Creta",
            year: 2021,
            seatingCapacity: 5,
            fuelType: "Petrol",
            dailyRentedPrice: 1800,
            availabilityStatus: "Not Available",
          },
          {
            carId: 3,
            brand: "Maruti Suzuki",
            model: "Swift",
            year: 2019,
            seatingCapacity: 5,
            fuelType: "Petrol",
            dailyRentedPrice: 1200,
            availabilityStatus: "Available",
          },
        ];

        setCars(dummyCars);
        setLoading(false);
      });
  }, []);

  return (
<div className="min-h-screen max-w-6xl mx-auto pt-24 pb-10 px-4">
      {/* Page Header */}
      <div className="text-center space-y-3 mb-16">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 to-blue-400 bg-clip-text text-transparent">
          Explore Cars
        </h1>
        <p className="text-lg opacity-80">
          Choose from a wide variety of premium rental cars.
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <p className="text-center text-lg opacity-70 animate-pulse">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {cars.map((car) => (
            <div
              key={car.carId}
              className="relative p-6 rounded-3xl bg-white/10 dark:bg-black/30 backdrop-blur-xl
              border border-white/10 shadow-2xl transition transform hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Car Title */}
              <h2 className="text-3xl font-bold mb-2">
                {car.brand}{" "}
                <span className="text-indigo-400 font-semibold">{car.model}</span>
              </h2>

              {/* Car Info */}
              <div className="space-y-2 text-sm opacity-90 mt-4">
                <p><strong>Year:</strong> {car.year}</p>
                <p><strong>Seats:</strong> {car.seatingCapacity}</p>
                <p><strong>Fuel:</strong> {car.fuelType}</p>
                <p><strong>Price/Day:</strong> <span className="font-bold">₹{car.dailyRentedPrice}</span></p>

                {/* Availability Badge */}
                <p className="mt-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                     ( car.availabilityStatus === "Available" || car.availabilityStatus==="AVAILABLE")
                        ? "bg-green-500/20 text-green-400 border border-green-300/20"
                        : "bg-red-500/20 text-red-400 border border-red-300/20"
                    }`}
                  >
                    {car.availabilityStatus}
                  </span>
                </p>
              </div>

              {/* View Details Button */}
              <button
                onClick={() => router.push(`/cars/${car.carId}`)}
                className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r
                 from-indigo-600 to-blue-500 text-white font-semibold
                 shadow-md hover:shadow-lg hover:from-indigo-700 hover:to-blue-600 transition"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
