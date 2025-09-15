import Filter from '@/components/filter'
import Hero from '@/components/hero'
import Products from '@/components/products'
import SubHero from '@/components/subhero'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { laptops } from '@/data'
import { Heart, ShoppingBasket } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export default function Home() {
  const models = [
  "Business Laptops",
  "Student Laptops",
  "Gaming Laptops",
  "Graphic Design / Creator Laptops",
  "Everyday Use",
  "Developer / Programming Laptops",
  "Travel-Friendly / Portable Laptops",
  "Work-from-Home Laptops",
  "Intel Core i3 Laptops",
  "Intel Core i5 Laptops",
  "Intel Core i7 Laptops",
  "Intel Core i9 Laptops",
  "AMD Ryzen 3 Laptops",
  "AMD Ryzen 5 Laptops",
  "AMD Ryzen 7 Laptops",
  "AMD Ryzen 9 Laptops",
  "4GB RAM Laptops",
  "8GB RAM Laptops",
  "16GB RAM Laptops",
  "32GB+ RAM Laptops",
  "SSD Storage Laptops",
  "HDD Storage Laptops",
  "Hybrid Storage Laptops",
  "Laptops with Dedicated GPU",
  "Touchscreen Laptops",
  "2-in-1 / Convertible Laptops",
  "Dell Laptops",
  "HP Laptops",
  "Lenovo Laptops",
  "Apple MacBooks",
  "ASUS Laptops",
  "Acer Laptops",
  "Microsoft Surface",
  "MSI Laptops",
  "Samsung Laptops",
  "Toshiba Laptops",
  "Windows 11 Laptops",
  "Windows 10 Laptops",
  "macOS Laptops",
  "Chrome OS Laptops",
  "Linux Laptops",
  "Grade A Condition",
  "Grade B Condition",
  "Grade C Condition",
  "Laptops with Fingerprint Reader",
  "Laptops with TPM Security",
  "Laptops with Privacy Screen",
  "Laptops with Webcam Shutter"
]

  return (
    <div className='container px-4  w-full relative  ml-auto mr-auto overflow-x-hidden pt-5 '>
         
            <section className='w-full '>
            <Filter models={models}/>
            <Hero/>
            <SubHero/>
            </section>
            {/* products section */}
            <Products brand='Dell'/>
            <Products brand='HP'/>
            <Products brand='ASUS'/>
            <Products brand='Lenovo'/>
            <Products brand='Microsoft'/>
          
    </div>
  )
}
