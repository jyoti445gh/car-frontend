"use client";

import axios from "axios";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function AddCar() {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    year: "",
    seatingCapacity: "",
    fuelType: "",
    dailyRentedPrice: "",
    availabilityStatus: "Available",
  });

  // LOAD TOKEN

  // INPUT HANDLER
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT FORM
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      brand: form.brand,
      model: form.model,
      year: Number(form.year),
      seatingCapacity: Number(form.seatingCapacity),
      fuelType: form.fuelType,
      dailyRentedPrice: Number(form.dailyRentedPrice),
      availabilityStatus: form.availabilityStatus,
    };

    try {
      const res = await axios.post("http://localhost:8080/cars", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      toast.success(res.data || "Car added successfully!");

      // RESET FORM
      setForm({
        brand: "",
        model: "",
        year: "",
        seatingCapacity: "",
        fuelType: "",
        dailyRentedPrice: "",
        availabilityStatus: "Available",
      });
    } catch (err: any) {
      toast.error(err.response?.data || "Failed to add car");
    }

    setLoading(false);
  };

  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-lg dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">Add a New Car</h2>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
        Fill the details below to add a car to the system.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Brand */}
        <LabelInputContainer>
          <Label htmlFor="brand">Brand</Label>
          <Input
            id="brand"
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="Toyota"
            required
          />
        </LabelInputContainer>

        {/* Model */}
        <LabelInputContainer>
          <Label htmlFor="model">Model</Label>
          <Input
            id="model"
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="Fortuner"
            required
          />
        </LabelInputContainer>

        {/* Year */}
        <LabelInputContainer>
          <Label htmlFor="year">Manufacture Year</Label>
          <Input
            type="number"
            id="year"
            name="year"
            value={form.year}
            onChange={handleChange}
            placeholder="2023"
            required
          />
        </LabelInputContainer>

        {/* Seating */}
        <LabelInputContainer>
          <Label htmlFor="seatingCapacity">Seating Capacity</Label>
          <Input
            type="number"
            id="seatingCapacity"
            name="seatingCapacity"
            value={form.seatingCapacity}
            onChange={handleChange}
            placeholder="7"
            required
          />
        </LabelInputContainer>

        {/* Fuel Type */}
        <LabelInputContainer>
          <Label htmlFor="fuelType">Fuel Type</Label>
          <select
            id="fuelType"
            name="fuelType"
            value={form.fuelType}
            onChange={handleChange}
            required
            className="w-full rounded-md border bg-transparent p-2 text-sm dark:border-neutral-700"
          >
            <option value="">Select</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </LabelInputContainer>

        {/* Rent Price */}
        <LabelInputContainer>
          <Label htmlFor="dailyRentedPrice">Daily Rent Price (₹)</Label>
          <Input
            type="number"
            id="dailyRentedPrice"
            name="dailyRentedPrice"
            value={form.dailyRentedPrice}
            onChange={handleChange}
            placeholder="2500"
            required
          />
        </LabelInputContainer>

        {/* Availability */}
        <LabelInputContainer>
          <Label htmlFor="availabilityStatus">Availability</Label>
          <select
            id="availabilityStatus"
            name="availabilityStatus"
            value={form.availabilityStatus}
            onChange={handleChange}
            className="w-full rounded-md border bg-transparent p-2 text-sm dark:border-neutral-700"
          >
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
          </select>
        </LabelInputContainer>

        {/* BUTTON */}
        <button
          disabled={loading}
          className="group/btn relative w-full rounded-md bg-black p-3 font-medium text-white transition hover:bg-neutral-800 dark:bg-zinc-900"
        >
          {loading ? "Saving..." : "Add Car"}
        </button>
      </form>
    </div>
  );
}

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return <div className={cn("flex w-full flex-col space-y-2", className)}>{children}</div>;
};
