import { dbConnect } from '@/lib/dbConnect'
import React from 'react'
import ProductCard from './components/ProductCard';

export default async function ProductsPage() {
  const products = await dbConnect("products").find().toArray();
  return (
      <div className='min-h-[calc(100vh-497px)] w-11/12 mx-auto mt-10'>
      <h1 className='text-3xl font-bold mb-5'>All Products</h1>
      <div className="grid grid-cols-4">
        {
        products.map(product=><ProductCard key={product?._id} product={product} ></ProductCard>)
      }
      </div>
    </div>
  )
}
