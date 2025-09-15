import React from 'react'
import { Button } from './ui/button'
import Image from 'next/image'

export default function Hero() {
  return (
        <div className='container flex flex-col-reverse items-start lg:flex-row lg:justify-between lg:items-center w-full rounded-2xl mt-3 lg:pl-24 p-4 border-2 bg-gray-200'>
        <div className='max-w-[440px]'>
              <h2 className='text-4xl text-orange-500 font-semibold mb-4'>All your faves are here</h2>
              <p className='opacity-80 mb-4 text-base'>Quality Refurbished Computers at Affordable Prices</p>
              <Button className='rounded-full' size="lg">Shop now</Button>
        </div>
             <Image className='object-cover mr-24' alt='laptop' src="/shopping-bg.png" width={280} height={280}/>
      </div>
  )
}
