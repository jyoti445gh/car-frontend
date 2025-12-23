"use client";

import { useEffect, useState } from "react";
import AdminDashboard from "@/components/AdminDashboard";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [userType, setUserType] = useState<string | null>(null);

  useEffect(() => {
    const type = localStorage.getItem("userType");
    setUserType(type);
  }, []);



  return (
    <>
      {userType === "Admin" ? <AdminDashboard /> : <Dashboard />}
    </>
  );
}
