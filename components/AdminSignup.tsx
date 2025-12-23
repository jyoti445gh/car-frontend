"use client";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminSignupForm() {
  const router = useRouter();
    const [token, setToken] = useState<string | null>(null);
    useEffect(() => {
      setToken(localStorage.getItem("token"));
    }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const data = {
      fname: formData.get("fname"),
      lname: formData.get("lname"),
      email: formData.get("email"),
      password: formData.get("password"),
      contactNo: formData.get("contact_no"),
      userType: "Admin",
      role: formData.get("role"), // added admin role
    };

    try {

        const res = await axios.post(  "http://localhost:8080/auth/register-admin", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      toast.success("Admin Registered Successfully");
      router.push("/");
      // if (res.data) {
      //   localStorage.setItem("token", "my-super-token");
      //   localStorage.setItem("userId", res.data.userId);

      //   return;
      // }

      // toast.error("Error while admin signup");
    } catch (err) {
      console.error(err);
      toast.error("Registration failed!");
    }
  };

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Admin Registration
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Fill the details to create an admin account
      </p>

      <form className="my-8" onSubmit={handleSubmit}>
        {/* First + Last Name */}
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label htmlFor="fname">First name</Label>
            <Input id="fname" name="fname" placeholder="John" type="text" required />
          </LabelInputContainer>

          <LabelInputContainer>
            <Label htmlFor="lname">Last name</Label>
            <Input id="lname" name="lname" placeholder="Doe" type="text" required />
          </LabelInputContainer>
        </div>

        {/* Email */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" placeholder="admin@example.com" type="email" required />
        </LabelInputContainer>

        {/* Password */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" placeholder="••••••••" type="password" required />
        </LabelInputContainer>

        {/* Contact Number */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="contact_no">Contact Number</Label>
          <Input
            id="contact_no"
            name="contact_no"
            placeholder="9876543210"
            type="text"
            required
          />
        </LabelInputContainer>

        {/* Admin Role */}
        <LabelInputContainer className="mb-6">
          <Label htmlFor="role">Role</Label>
          <select
            id="role"
            name="role"
            className="border rounded-md p-2 dark:bg-black"
            required
          >
            <option value="">Select Role</option>
            <option value="Super Admin">Super Admin</option>
            <option value="Manager">Manager</option>
            <option value="Support">Support</option>
          </select>
        </LabelInputContainer>

        {/* Submit Button */}
        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white 
          shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset]
          dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 
          dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Register Admin →
          <BottomGradient />
        </button>

        <Link href="/signin" className="text-sm mt-3 block">
          Already have an account? <i className="text-blue-500 underline cursor-pointer">Login</i>
        </Link>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent 
        dark:via-neutral-700" />
      </form>
    </div>
  );
}

const BottomGradient = () => (
  <>
    <span className="absolute inset-x-0 -bottom-px block h-px w-full 
      bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 
      transition duration-500 group-hover/btn:opacity-100" />

    <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 
      bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 
      blur-sm transition duration-500 group-hover/btn:opacity-100" />
  </>
);

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex w-full flex-col space-y-2", className)}>
    {children}
  </div>
);
