import { dbConnect } from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default async function ProductDetails({ params }) {
    const {id} = await params;
    
    const product = await dbConnect("products").findOne({_id:new ObjectId(id[0])});
  return (
      <div className="min-h-[calc(100vh-497px)]">
          <div className="max-w-4xl mx-auto p-6">
      {/* Product Card */}
      <div className="flex flex-col lg:flex-row bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Image */}
                  <div className="lg:w-1/2 w-full">
                      
          <Image
            src={product?.image}
                          alt={product?.item}
                          width={500}
                          height={500}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="lg:w-1/2 w-full p-6 flex flex-col">
          <h1 className="text-3xl font-bold mb-2">{product?.item}</h1>
          <p className="text-gray-600 mb-4">{product?.itemDescription}</p>

          <div className="mb-2">
            <span className="font-semibold">Seller Name:</span> {product?.name}
          </div>
          <div className="mb-4">
            <span className="font-semibold">Email:</span> {product?.email}
          </div>

          {/* Button */}
          <div className="mt-auto">
            <Link href="/products">
              <button className="bg-[#d4a373] cursor-pointer text-white py-2 px-4 rounded w-full hover:bg-[#b37b53] transition">
                Back to Products
              </button>
            </Link>
          </div>
        </div>
      </div>
      </div>
     </div>
  )
}
