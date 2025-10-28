import Link from 'next/link'
import React from 'react'

export default function HeroSection({ data }) {
  return (
    <div className='w-full h-screen bg-cover bg-center bg-no-repeat' style={{ backgroundImage: data.img }}>
      <div className='bg-black/30 w-full h-screen flex flex-col  items-center justify-between py-20'> 
        <div className='text-white flex flex-col items-center justify-center w-full h-screen'>
            <p className='text-6xl'>{data.icon}</p>
            <span className='text-5xl py-6 font-serif tracking-widest'>{data.title}</span>
            <span className='text-xl font-serif tracking-wide'>{data.subtitle}</span>
        </div>
        <div className='flex gap-8'>
            {data.icons.map((elem,index)=>(
                <Link key={index} href={elem.path} target="_blank" className='text-white text-6xl'>{elem.icons}</Link>
            ))}
        </div>
        </div>  
    </div>
  )
}