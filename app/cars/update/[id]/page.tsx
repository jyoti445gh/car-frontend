"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Toaster, toast } from "react-hot-toast";

export default function UpdateCarPage() {
  const { id } = useParams();
  const router = useRouter();

  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Fetch existing car data
  useEffect(() => {
    const loadCar = async () => {
      try {
        const res = await fetch(`http://localhost:8080/cars/${id}`);
        const data = await res.json();
        setCar(data);
      } catch {
        toast.error("Failed to load car data.");
      }
      setLoading(false);
    };

    loadCar();
  }, [id]);

  // Submit updated car details
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:8080/cars/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(car),
      });

      const msg = await res.text();
      toast.success(msg);

      setTimeout(() => router.push("/"), 1500);
    } catch {
      toast.error("Update failed");
    }
  };

  if (loading)
    return (
      <p className="text-center mt-20 text-lg opacity-70">Loading...</p>
    );

  if (!car)
    return (
      <p className="text-center mt-20 text-red-600">
        Car not found
      </p>
    );

  return (
    <div className="max-w-2xl mx-auto py-24 px-4">
      <Toaster />

      <h1 className="text-4xl font-bold text-center mb-8">
        Update Car Details
      </h1>

      <form
        onSubmit={handleSubmit}
        className="p-8 rounded-2xl shadow-xl backdrop-blur-xl 
                   bg-white/30 dark:bg-black/30 border border-white/20"
      >
        {/* BRAND */}
        <FormInput
          label="Brand"
          value={car.brand}
          onChange={(val) => setCar({ ...car, brand: val })}
        />

        {/* MODEL */}
        <FormInput
          label="Model"
          value={car.model}
          onChange={(val) => setCar({ ...car, model: val })}
        />

        {/* YEAR */}
        <FormInput
          label="Year"
          type="number"
          value={car.year}
          onChange={(val) => setCar({ ...car, year: val })}
        />

        {/* SEATING CAPACITY */}
        <FormInput
          label="Seating Capacity"
          type="number"
          value={car.seatingCapacity}
          onChange={(val) => setCar({ ...car, seatingCapacity: val })}
        />

        {/* FUEL TYPE */}
        <div className="mb-5">
          <label className="font-semibold">Fuel Type</label>
          <select
            value={car.fuelType}
            onChange={(e) =>
              setCar({ ...car, fuelType: e.target.value })
            }
            className="w-full mt-2 px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 
                       border border-gray-400 dark:border-gray-600"
          >
            <option>Petrol</option>
            <option>Diesel</option>
            <option>CNG</option>
            <option>Electric</option>
          </select>
        </div>

        {/* PRICE */}
        <FormInput
          label="Daily Rent Price (₹)"
          type="number"
          value={car.dailyRentedPrice}
          onChange={(val) =>
            setCar({ ...car, dailyRentedPrice: val })
          }
        />

        {/* STATUS */}
        <div className="mb-5">
          <label className="font-semibold">Availability Status</label>
          <select
            value={car.availabilityStatus}
            onChange={(e) =>
              setCar({ ...car, availabilityStatus: e.target.value })
            }
            className="w-full mt-2 px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 
                       border border-gray-400 dark:border-gray-600"
          >
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="NOT_AVAILABLE">RENTED</option>
          </select>
        </div>

        <button
          type="submit"
          className="mt-6 w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold 
                     hover:bg-indigo-700 transition shadow-lg"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}

/* ---------------------------------- */
/* Reusable Input Component           */
/* ---------------------------------- */
function FormInput({
  label,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: any;
  onChange: (value: any) => void;
}) {
  return (
    <div className="mb-5">
      <label className="font-semibold">{label}</label>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-2 px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 
                   border border-gray-400 dark:border-gray-600"
      />
    </div>
  );
}
