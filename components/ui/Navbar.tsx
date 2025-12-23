"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./button";
import toast from "react-hot-toast";
import { useRouter, usePathname } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [token, setToken] = useState("");

  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t || "");
  }, [pathname]);   // <- KEY FIX

  const navLinks = [
    { name: "Bookings", href: "/bookings" },
    { name: "Cars", href: "/cars" },
  ];

  const handleAuth = () => {
    if (token === "my-super-token") {
      localStorage.clear();
      toast.success("Logout Successfully");
      setToken("");
      return;
    }
    router.push("/signup");
  };

  return (
    <nav className="w-full bg-white/20 backdrop-blur-md border-b border-white/10 fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        <Link href="/" className="text-2xl font-bold">
          CarRental
        </Link>

        <div className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <Link key={link.name} href={link.href} className="pt-2">
              {link.name}
            </Link>
          ))}

          <Button onClick={handleAuth}>
            {token === "my-super-token" ? "Logout" : "Signup"}
          </Button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
