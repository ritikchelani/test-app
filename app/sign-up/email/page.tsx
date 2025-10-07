'use client'
import { OTPInput, sendDemoOTP } from '@/components/OTPInput'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { useState } from 'react'

export default function EmailCreate(){
  const [email,setEmail]=useState('')
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="bg-[#26A042] flex items-center justify-center p-12">
        <div className="text-white text-center">
          <img src="/logo.jpg?v=2" alt="logo" className="mx-auto w-40 h-40 rounded-3xl"/>
          <div className="text-4xl font-extrabold mt-6">Wellvantage</div>
        </div>
      </div>
      <div className="flex items-center justify-center p-8 lg:p-14">
        <div className="w-full max-w-[700px]">
          <h1 className="text-3xl font-extrabold text-center mb-10">Create Account</h1>

          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="flex gap-3 mb-8">
            <input className="w-full h-14 rounded-2xl text-[15px] shadow-sm border border-gray-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500" placeholder="you@example.com" onChange={e=>setEmail(e.target.value)} />
            <button className="h-14 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold" onClick={()=>{ const c = sendDemoOTP(email||'your email'); localStorage.setItem('emailOTP', c) }}>Verify</button>
          </div>

          <div className="flex justify-start">
            <OTPInput onComplete={(code)=>{
              const ok = code === localStorage.getItem('emailOTP')
              toast[ok? 'success':'error'](ok? 'Email verified ✅' : 'Invalid OTP')
            }}/>
          </div>

          <div className="mt-10">
            <Link href="/login" className="w-full bg-[#26A042] hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-center transition-colors inline-block">Continue</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
