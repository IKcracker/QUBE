import { Laptop } from '@/types'
import { Heart, ShoppingBasket } from 'lucide-react'
import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

export default function Product({laptop}:{laptop:Laptop}) {
  return (<div key={laptop.id} className='border-2 relative p-4 rounded'>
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
