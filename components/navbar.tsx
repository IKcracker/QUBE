"use client"
import React from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import Link from 'next/link'
import {Heart, Menu, MenuIcon, ShoppingBag, ShoppingBasket, User, User2, User2Icon, X } from 'lucide-react'

export default function NavBar() {

    const [query , setQuery] = React.useState<string>("")
    const [isMobile , setIsMobile] = React.useState<boolean>(false)

    const links = [
       {
            name:"Wish",
            url:"#",
            icon:<Heart/>
        },
        {
            name:"Cart",
            url:"#",
            icon:<ShoppingBag/>
        },
  
         {
            name:"My Account",
            url:"#",
            icon:<User2/>
        }

    ]
    const handleSearch = ()=>{
        if(!query) return
        console.log(query)
        setQuery("")
    }
  return (
    <nav className='flex container  ml-auto mr-auto justify-between items-center pr-4'>
        <div>
            <img className='w-[200px] h-auto object-cover' src={'https://static.wixstatic.com/media/4bc4e4_53fe39065cf147c9ac8c27acf7147104~mv2.png/v1/fill/w_286,h_133,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/New%20Qube%20Logo%20Website.png'}/>
        </div>
        <div className='flex gap-8 items-center'>
        <div className='hidden lg:flex items-center'>
            <Input className='rounded-l-full' id='search' placeholder='Search for products...' value={query} onChange={(e)=>setQuery(e.target.value)}/>
            <Button onClick={handleSearch} className='rounded-r-full'>Search</Button>
        </div>
        <ul className='hidden md:flex gap-2 items-center'>

            {links.map((link, index)=>
             link.icon?<Button className='rounded-full border-r text-center border-black transition duration-200' size="icon" key={index}>{link.icon}</Button>:
             <li key={index}><Link href={link.url} className='hover:underline px-3 text-sm '>{link.name}</Link></li>
            )
            }       
        </ul>
        {!isMobile?<Button onClick={()=>setIsMobile(!isMobile)} className='md:hidden' variant="outline" size="icon"><Menu size={48}/></Button>:
        <ul className='w-full md:hidden flex bg-white p-4 flex-col gap-3 h-full absolute top-0 right-0'>
            <Button onClick={()=>setIsMobile(!isMobile)} className='md:hidden' variant="outline" size="icon">
                <X size={48}/>
            </Button>
            
             {links.map((link, index)=>
             link.icon?<Button className='rounded-full max-w-[100px]'  size="sm" key={index}>{link.icon}</Button>:
             <li key={index}><Link href={link.url} className='hover:underline transition duration-200'>{link.name}</Link></li>
            )
            }      
        </ul>
        }
        
        </div>
        
    </nav>

  )
}
