import Link from "next/link";
import React from "react";

export default function ProductCard({ product }) {
  const { image, itemDescription, item } = product;
  return (
    <div className="rounded-lg shadow-lg relative p-4 w-full max-w-sm flex flex-col">
  <div className="text-center overflow-hidden flex flex-col flex-1">
    <img
      src={image}
      alt="Product Image"
      className="object-cover w-full h-60 mb-2 hover:scale-104 transition-all duration-500"
    />
    <h3 className="text-lg font-bold">{item}</h3>
    <p>{itemDescription}</p>
    <div className="mt-auto">
      <Link href={`/products/${product?._id}`}>
        <button className="mt-4 w-full bg-[#d4a373] text-white py-2 cursor-pointer rounded">
          View
        </button>
      </Link>
    </div>
  </div>
</div>

  );
}
