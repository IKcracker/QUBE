import React from 'react'
import Product from './card'
import { laptops } from '@/data'

export default function Products({brand}:{brand:string}) {
  return (
            <section className='py-3 mt-3'>
              <h2 className='mb-2 text-lg font-semibold'>{brand} Laptops</h2>
              <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
              {
                laptops.map((laptop) =>{
                  return laptop.brand === brand && <Product key={laptop.id} laptop={laptop}/>
                })
              }
              </div>
            </section>
  )
}
