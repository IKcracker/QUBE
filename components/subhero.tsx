import React from 'react'
import { Button } from './ui/button'

export default function SubHero() {
  return (
    <div className='flex justify-between mt-3 rounded-2xl bg-gray-200 py-8 px-4'>
              <div>
              <h1 className='text-2xl font-bold mb-2'>Shopping made easy</h1>
              <p className='text-sm opacity-80'>Enjoy reliability, Secure deliveries and hassle-free returns.</p>
              </div>
              <Button size="lg" className='rounded-full'>Start now</Button>
    </div>
  )
}
