
"use client"
import { Laptop } from '@/types'
import { Heart, ShoppingBasket } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'



export default function Product({laptop}:{laptop:Laptop}) {
  const router = useRouter()
  return (<div onClick={()=>router.push(`products/${laptop.id}`)} key={laptop.id} className='border-2 cursor-pointer relative p-4 rounded'>
                    <span className={cn(laptop.condition === "Grade A" ? "bg-green-400":laptop.condition === "Grade B"?"bg-orange-500":"bg-red-500", "p-1")}>{laptop.condition}</span>
                    <Heart size={32} className='absolute top-5 right-5'/>
                    <Image src="/shopping-bg.png" alt={laptop.brand} width={240} height={320} className='w-full'/>
                    <div>
                      <h4 className='font-bold text-xl'>{laptop.model}</h4>
                      <div className='flex w-full justify-between items-center'>
                          <p className='font-semibold'>R{laptop.price}</p>
                          <Button size="icon" variant="outline" className='rounded-full'><ShoppingBasket/></Button>
                      </div>
                      
                    </div>
                  </div>
  )
}
