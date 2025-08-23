"use client"
import { useSession } from "next-auth/react";
import React from "react";

export default function AddProduct() {
  const session = useSession();
  const user = session?.data?.user;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const item = e.target.item.value;
    const itemDescription = e.target.itemDescription.value;
    const file = e.target.image.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/auth/upload', { method: 'POST', body: formData });
    const data = await res.json();

    if (res.ok) {
      const productData = {
      name,
      email,
      item,
      itemDescription,
      image:data?.url
      }

      const res = await fetch("/api/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
      });

    const result = await res.json();
    if (res.ok) {
      e.target.reset();
    } else {
      alert( result.error);
    }
     
    }
  }

  return (
    <div>
      <h3 className="text-3xl font-semibold mb-3">Add Item</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 bg-white rounded-xl shadow">
        <div className="flex flex-col gap-1">
          <label className="label flex gap-2 items-center font-medium text-gray-700">Name</label>
          <input
            type="text"
            value={user?.name || ""}
            readOnly
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-accent transition-all"
            name="name"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="label flex gap-2 items-center font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={user?.email || ""}
            name="email"
            readOnly
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-accent transition-all"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="label flex gap-2 items-center font-medium text-gray-700">Item Name</label>
          <input
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-accent transition-all"
            type="text"
            name="item"
            required
            placeholder="Enter Item Name"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="label flex gap-2 items-center font-medium text-gray-700">Image File</label>
          <input
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-accent transition-all"
            type="file"
            required
            name="image"
            placeholder="Select a file"
          />
        </div>
        
        <div className="col-span-1 lg:col-span-2 flex flex-col gap-1">
          <label className="label flex gap-2 items-center font-medium text-gray-700">Item Description (Optional)</label>
          <textarea
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-accent transition-all"
            placeholder="Fresh, organic, etc."
            rows={3}
            name="itemDescription"
          />
        </div>

        {/* Submit */}
        <div className="col-span-1 lg:col-span-2">
          <button
            className="text-lg font-semibold bg-[#d4a373] px-4 py-1 rounded-sm text-white cursor-pointer"
            type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
