"use client"
import Link from 'next/link'
import React from 'react'
import { signIn } from "next-auth/react"
// import { useRouter } from 'next/router'
import { redirect } from 'next/navigation'

export default function LoginPage() {
  // const router = useRouter();
  const handleSubmit = async(e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const response = await signIn("credentials", { email, password, redirect: false })
    if (response.ok) {
      redirect("/")
    }
    
  }
  return (
          <div className="pt-20">
      <div className=" flex justify-center relative overflow-hidden">
        <div className="relative flex  max-w-4xl p-3 gap-5 w-full bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Form Section */}
          <div className="w-full p-8">
            <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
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
               Don't have an account ?
              <Link href="/register" className="text-blue-500 hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
    
  )
}
