'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const IMGS = [
  'https://images.unsplash.com/photo-1576678927484-cc907957088c', // man in gym
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438', // weights
  'https://images.unsplash.com/photo-1517832606299-7ae9b720a186'  // training
]

export default function Carousel(){
  const [idx,setIdx]=useState(0)
  useEffect(()=>{ const t=setInterval(()=>setIdx(i=> (i+1)%IMGS.length), 5000); return()=>clearInterval(t) },[])
  return (
    <div className="relative h-full w-full">
      <Image src={IMGS[idx]} alt="fitness" fill priority className="object-cover" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute top-12 left-10 right-10 text-white max-w-xl">
        <h2 className="text-3xl md:text-4xl font-extrabold leading-snug">More Members, More Revenue.
          <br/>Smarter Gym Management.</h2>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {IMGS.map((_,i)=> (
          <span key={i} className={`h-2.5 w-2.5 rounded-full ${i===idx? 'bg-green-500':'bg-white/70'}`} />
        ))}
      </div>
    </div>
  )
}
