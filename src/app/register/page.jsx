"use client"
import Link from "next/link";
import React from "react";
import { register } from "../actions/auth/registerUser";
import { redirect } from "next/navigation";

export default function RegisterPage() {
    const handleSubmit = async(e) => {
      e.preventDefault();
      const name = e.target.name.value;
      const email = e.target.email.value;
      const password = e.target.password.value;
      const result = await register({ name, email, password });
      console.log(result);
      if (result.insertedId) {
        redirect("/login")
      }
    }
  return (
    <div className="pt-20">
      <div className=" flex justify-center relative overflow-hidden">
        <div className="relative flex  max-w-4xl p-3 gap-5 w-full bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Form Section */}
          <div className="w-full p-8">
            <h2 className="text-3xl font-bold text-center mb-6">Register</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none  placeholder:text-gray-400"
                  required
                />
              </div>
              <div className="">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none placeholder:text-gray-400"
                  required
                />
              </div>
              <div className="">
                <input
                  type= "password"
                  name="password"
                  placeholder="Password"
                  className="w-full pl-10 pr-10 py-2 border  rounded-lg focus:outline-none  placeholder:text-gray-400"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#d4a373] cursor-pointer text-white py-2 rounded-lg  transition duration-200">
                Sign Up
              </button>
            </form>
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?
              <Link href="/login" className="text-blue-500 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
