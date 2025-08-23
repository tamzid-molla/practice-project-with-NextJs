"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function NavBar() {
  const path = usePathname();
  const session = useSession();
  if (path === "/dashboard" || path === "/dashboard/add-product") return;
  return (
    <nav className="bg-[#fefae0]">
      <div className="flex justify-between py-3 items-center w-11/12 mx-auto">
        <div className="text-2xl font-bold">E-Commerce</div>
        <ul className="flex items-center gap-14">
          <Link href={"/"} className="font-semibold">
            Home
          </Link>
          <Link href={"/products"} className="font-semibold">
            Products
          </Link>
          {
            session.status==="authenticated" && <Link href={"/dashboard"} className="font-semibold">
            Dashboard
          </Link>
          }
          
        </ul>
        <div className="flex gap-4">
          {session.status === "authenticated" ? (
            <button
              onClick={() => signOut()}
              className="text-lg cursor-pointer font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white ">
              Logout
            </button>
          ) : (
            <>
              <Link href={"/login"}>
                <button className="text-lg cursor-pointer font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white ">Login</button>
              </Link>
              <Link href={"/register"}>
                <button className="text-lg cursor-pointer font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white ">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
