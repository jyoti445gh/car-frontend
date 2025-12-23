"use client"; 
import { useRouter } from "next/navigation";
import { HoverBorderGradient } from "./ui/hover-border-gradient";

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="w-full max-w-5xl mx-auto text-center py-20 space-y-6">

      <h1 className="text-5xl font-bold tracking-tight">
        Dashboard
      </h1>

      <p className="text-lg opacity-75 max-w-2xl mx-auto">
        Welcome to your Car Rental Management Dashboard.
        Here you will manage cars, bookings, customers, analytics, and more.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

        {/* Card 1 */}
        <div className="p-6 backdrop-blur-md bg-white/20 dark:bg-black/20 rounded-2xl border border-white/10 shadow-lg">
          <h2 className="text-xl font-semibold">Total Cars</h2>
          <p className="text-4xl font-bold mt-2">48</p>
        </div>

        {/* Card 2 */}
        <div className="p-6 backdrop-blur-md bg-white/20 dark:bg-black/20 rounded-2xl border border-white/10 shadow-lg">
          <h2 className="text-xl font-semibold">Active Bookings</h2>
          <p className="text-4xl font-bold mt-2">12</p>
        </div>

        {/* Card 3 */}
        <div className="p-6 backdrop-blur-md bg-white/20 dark:bg-black/20 rounded-2xl border border-white/10 shadow-lg">
          <h2 className="text-xl font-semibold">Registered Users</h2>
          <p className="text-4xl font-bold mt-2">324</p>
        </div>

      </div>

      <div className="flex justify-center item-center mt-10">
        <HoverBorderGradient
          onClick={() => router.push("/cars")}
        >
          See All Cars
        </HoverBorderGradient>
      </div>
    </div>
  );
}
