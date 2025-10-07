'use client'
import { useRef } from 'react'
import toast from 'react-hot-toast'

export function OTPInput({ length=6, onComplete }:{ length?: number; onComplete:(code:string)=>void }){
  const inputs = Array.from({ length })
  const refs = useRef<HTMLInputElement[]>([])

  return (
    <div className="flex gap-3 mb-6">
      {inputs.map((_,i)=> (
        <input key={i} maxLength={1} className="w-12 h-12 rounded-lg border border-gray-300 text-center text-lg font-semibold focus:ring-2 focus:ring-green-500/30 focus:border-green-500 outline-none" inputMode="numeric"
          onChange={(e)=>{
            const v=e.currentTarget.value.replace(/\D/g,'')
            e.currentTarget.value=v
            if(v && i<length-1) refs.current[i+1]?.focus()
            const code = refs.current.map(x=>x?.value ?? '').join('')
            if(code.length===length){ onComplete(code) }
          }}
          ref={(el)=>{ if(el) refs.current[i]=el }}
        />
      ))}
    </div>
  )
}

export function sendDemoOTP(to: string){
  const code = '123456'
  toast.success(`OTP sent to ${to}. Code: ${code}`)
  return code
}
