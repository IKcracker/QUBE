"use client"
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getLaptop } from '@/modules/helpers'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import React from 'react'

export default function Product() {
    const {productId} = useParams()
    const id = productId && productId as string
    
    const laptop = getLaptop(Number(id))
    console.log(laptop)
  return (
    <div className='container grid grid-cols-1 lg:grid-cols-2 mx-auto px-4'>
      <div>
        <Image src="/shopping-bg.png" alt={laptop? laptop?.brand: "laptop"} width={300} height={450}/> 
      </div>
       <div className='p-4 border rounded'>
        <h1 className='text-2xl font-bold'>{laptop?.brand}-{laptop?.model}</h1>
        <h2 className='text-xs'>refurbished <span className={cn(laptop?.condition === "Grade A" ? "bg-green-400":laptop?.condition === "Grade B"?"bg-orange-500":"bg-red-500", "rounded px-1")}>{laptop?.condition}</span></h2>
        <div className='flex justify-between items-center'>
          <h2>R{laptop?.price}</h2>
          <Button className='rounded-full'><ShoppingCart/> Add to cart</Button>
        </div>
       </div>
    </div>
  )
}
