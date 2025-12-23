"use client";
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function SigninForm() {
    const router = useRouter();
  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const res = await axios.post('http://localhost:8080/auth/login',data);
    if(res.data){
        localStorage.setItem("token","my-super-token");
        localStorage.setItem("userId",res.data.userId);
        localStorage.setItem("userType",res.data.userType);
        
        toast.success("Signi in coplete");
        router.push("/");
        return;
    }

    toast.error("Error whiling error");
  };

  return (
    <div className="shadow-input mx-auto w-full max-w-md rounded-none bg-white p-4 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Welcome Back 
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Login to access your account
      </p>

      <form className="my-8" onSubmit={handleSubmit}>
        {/* Email */}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            placeholder="example@gmail.com"
            type="email"
            required
          />
        </LabelInputContainer>

        {/* Password */}
        <LabelInputContainer className="mb-6">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            placeholder="••••••••"
            type="password"
            required
          />
        </LabelInputContainer>

        {/* Login Button */}
        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white 
          shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset]
          dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 
          dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Sign in →
          <BottomGradient />
        </button>

      <Link href="/signup" className="text-sm pt-10">
        <span>
           Create an account {" "}
            <i className="text-blue-500 underline cursor-pointer">Sign up</i>
        </span>
        </Link>
        {/* Divider */}
        <div
          className="my-8 h-[1px] w-full bg-gradient-to-r 
          from-transparent via-neutral-300 to-transparent 
          dark:via-neutral-700"
        />
      </form>

    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span
        className="absolute inset-x-0 -bottom-px block h-px w-full 
      bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 
      transition duration-500 group-hover/btn:opacity-100"
      />

      <span
        className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 
      bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 
      blur-sm transition duration-500 group-hover/btn:opacity-100"
      />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
