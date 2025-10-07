'use client'
import toast from 'react-hot-toast'
import { OTPInput, sendDemoOTP } from '@/components/OTPInput'
import { useState } from 'react'
import Link from 'next/link'

export default function Details(){
  const [sentTo, setSentTo] = useState('')
  const [ok, setOk] = useState(false)

  const field = "w-full h-14 rounded-2xl text-[15px] shadow-sm border border-gray-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500";
  const labelCls = "block text-sm font-medium text-gray-700 mb-2";

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="bg-[#26A042] flex items-center justify-center p-12">
        <div className="text-white text-center">
          <img src="/logo.jpg?v=2" alt="logo" className="mx-auto w-44 h-44 rounded-3xl"/>
          <div className="text-4xl font-extrabold mt-6 tracking-tight">Wellvantage</div>
        </div>
      </div>

      {/* Right content */}
      <div className="flex items-start justify-center p-6 lg:p-16">
        <div className="w-full max-w-[640px]">
          <h1 className="text-[28px] font-extrabold text-gray-800">Details</h1>
          <div className="mt-3">
            <div className="text-[15px] font-semibold text-gray-800">Let’s build your gym’s digital HQ! ✨</div>
            <div className="text-xs text-gray-500 mt-1">Enter your name, address & contact so we can tailor everything for your business.</div>
          </div>

          <div className="mt-8 space-y-7">
            <div>
              <label className={labelCls}>Gym Name*</label>
              <input className={field} placeholder="Gym Name" />
            </div>
            <div>
              <label className={labelCls}>Gym Owner's First Name*
                <span className="block text-xs text-gray-500 font-normal">(will have access to all features of the app)</span>
              </label>
              <input className={field} placeholder="First Name" />
            </div>
            <div>
              <label className={labelCls}>Last Name*</label>
              <input className={field} placeholder="Last Name" />
            </div>
            <div>
              <label className={labelCls}>Address Line 1*</label>
              <input className={field} placeholder="Address Line 1" />
            </div>
            <div>
              <label className={labelCls}>Address Line 2*</label>
              <input className={field} placeholder="Address Line 2" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className={labelCls}>City*</label>
                <input className={field} placeholder="City" />
              </div>
              <div>
                <label className={labelCls}>State*</label>
                <input className={field} placeholder="State" />
              </div>
              <div>
                <label className={labelCls}>Country*</label>
                <input className={field} placeholder="Country" />
              </div>
            </div>
            <div>
              <label className={labelCls}>Phone Number</label>
              <div className="flex gap-3">
                <select className={`${field} w-28 pr-8`}><option>+91</option></select>
                <input className={`${field} flex-1`} placeholder="90000 00000" onChange={(e)=>setSentTo(e.target.value)} />
                <button className="h-14 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold" onClick={()=>{ const code = sendDemoOTP(sentTo || 'your number'); localStorage.setItem('phoneOTP', code) }}>Verify</button>
              </div>
            </div>
            <div className="flex justify-center">
              <OTPInput onComplete={(code)=>{
                const ok = code === localStorage.getItem('phoneOTP')
                setOk(ok)
                toast[ok?'success':'error'](ok? 'Phone verified ✅' : 'Invalid OTP')
              }}/>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <input type="checkbox" id="pp" className="h-4 w-4 rounded"/>
            <label htmlFor="pp" className="text-sm text-gray-700">I agree to the <a href="#" className="underline">Privacy Policy</a>.</label>
          </div>

          <div className="mt-8 flex justify-center">
            <Link href="/sign-up/email" className="inline-block w-full sm:w-[320px] bg-[#26A042] hover:bg-green-600 text-white h-12 leading-[48px] rounded-full font-semibold text-center transition-colors">Next</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
