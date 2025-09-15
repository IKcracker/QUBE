import React from 'react'

export default function Filter({models}:{models:string[]}) {
  return (
     <ul className="flex justify-start items-center w-full overflow-x-auto gap-3  mb-3 whitespace-nowrap">
                {models.map((model) => (
                  <li key={model}>
                    <button
                      
                      className=" hover:text-blue-500 px-2 cursor-pointer  border-x-black text-xs whitespace-nowrap"
                    >
                      {model}
                    </button>
                  </li>
                ))}
    </ul>
  )
}
