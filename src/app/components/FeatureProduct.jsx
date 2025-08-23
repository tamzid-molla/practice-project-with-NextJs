import { dbConnect } from '@/lib/dbConnect'
import React from 'react'
import ProductCard from '../products/components/ProductCard';
import Link from 'next/link';

export default async function FeatureProduct() {
    const products = await dbConnect("products").find().limit(4).toArray();
  return (
      <div className='mt-28'>
          <div className="flex justify-between mb-4">
              <h3 className='text-2xl font-semibold'>Feature Products</h3>
              <Link href={"/products"} className='underline pb-1'>See All</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {
                  products.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
              }
          </div>
    </div>
  )
}
