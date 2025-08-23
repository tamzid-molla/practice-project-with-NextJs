import Link from "next/link";
import React from "react";

export default function DashboardSidebar({ toggleSidebar,isOpen }) {
  return (
    <div
      className={` p-4 w-64 h-full fixed bg-[#fefae0] overflow-y-auto md:static top-0 left-0 z-40 transform ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0 transition-transform duration-300 ease-in-out`}>
      <div className="flex flex-col gap-4 h-full">
        <button className="md:hidden self-end mb-4 text-xl" onClick={toggleSidebar}>
          ✖
        </button>
        <div className="flex flex-col space-y-2 h-full">
            <Link href={"/dashboard"}>Dashboard</Link>
            <Link href={"/dashboard/add-product"}>Add Product</Link>
            <Link href={"/"}>Back Home</Link>
        </div>
      </div>
    </div>
  );
}
