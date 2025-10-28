import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Bookonline({ data }) {
  return (
     <div className='w-full my-44'>
        <div className='w-full flex flex-col items-center justify-center gap-y-4'>
          <Link href={'/'} className='text-4xl font-serif '>{data.title}</Link>
          <p className='border border-b-2 px-38'></p>
        </div>
        <div className='mt-20 flex lg:flex-row flex-col lg:w-2/3 w-auto mx-auto p-10 border-4 border-black bg-[#658E9C] text-white' >
          <Image src={data.img} 
          alt='greenCar' 
          width={910} 
          height={642}
          className='w-[1000px] lg:h-[800px] h-auto object-cover shadow-2xl shadow-black'
          />
          <div className='flex flex-col items-start justify-center mx-auto gap-y-6 lg:py-0 py-10'>
            {data.list.map((elem,index)=>(
              <Link href={"#"} key={index} className='text-3xl font-serif'>{elem.name}</Link>
            ))}
            <button className='mt-8 px-16 py-4 border-2 border-black text-2xl cursor-pointer tracking-widest font-head hover:underline hover:bg-[#b6cbd2]'>BookOnline</button>
          </div>
        </div>
     </div>
  )
}
