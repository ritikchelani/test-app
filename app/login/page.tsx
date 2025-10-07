'use client'
import Link from 'next/link'
import { OTPInput, sendDemoOTP } from '@/components/OTPInput'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Login(){
  const [email,setEmail]=useState('')
  const [ok,setOk]=useState(false)
  const router = useRouter()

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
          <h1 className="text-3xl font-extrabold text-center mb-10">Login</h1>

          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="flex gap-3 mb-8">
            <input className="w-full h-14 rounded-2xl text-[15px] shadow-sm border border-gray-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500" placeholder="you@example.com" onChange={e=>setEmail(e.target.value)} />
            <button className="h-14 px-6 rounded-2xl bg-[#26A042] hover:bg-[#1f8439] text-white text-sm font-semibold" onClick={()=>{ const c = sendDemoOTP(email||'your email'); localStorage.setItem('loginOTP', c) }}>Get OTP</button>
          </div>

          <label className="block text-sm font-medium text-gray-700 mb-2">Passcode</label>
          <div className="mb-10">
            <OTPInput onComplete={(code)=>{
              const ok = code === localStorage.getItem('loginOTP')
              setOk(ok)
              toast[ok?'success':'error'](ok? 'Welcome back!' : 'Invalid OTP')
              if(ok) setTimeout(()=> router.push('/dashboard/leads'), 600)
            }}/>
          </div>

          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-gray-300 flex-1"/>
            <span className="text-gray-500 text-sm">OR</span>
            <div className="h-px bg-gray-300 flex-1"/>
          </div>

          <div className="space-y-4">
            <button className="w-full bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-3 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.676 32.91 29.205 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.84 1.154 7.957 3.043l5.657-5.657C34.943 6.053 29.733 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-1.341-.138-2.651-.389-3.917z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.297 16.64 18.79 12 24 12c3.059 0 5.84 1.154 7.957 3.043l5.657-5.657C34.943 6.053 29.733 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.159 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.205 36 24.714 36 24 36c-5.188 0-9.665-3.058-11.314-7.348l-6.52 5.022C9.463 39.72 16.206 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.132 3.284-4.09 5.86-7.694 6.57l6.19 5.238C36.729 37.328 40 31.333 40 24c0-1.341-.138-2.651-.389-3.917z"/>
              </svg>
              Continue with Google
            </button>
            <button className="w-full bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-3 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.365 1.43c0 1.14-.417 2.17-1.243 3.09-.995 1.053-2.195 1.663-3.5 1.564-.108-1.1.343-2.19 1.2-3.11.93-1.01 2.33-1.74 3.543-1.544zM21.5 17.18c-.41.95-.9 1.82-1.48 2.6-.78 1.03-1.42 1.74-1.91 2.11-.73.6-1.51.91-2.34.93-.6 0-1.33-.17-2.19-.5-.86-.33-1.65-.49-2.36-.49-.72 0-1.52.16-2.41.49-.9.33-1.61.5-2.14.52-.81.03-1.61-.28-2.41-.92-.52-.39-1.17-1.1-1.95-2.14-.84-1.11-1.54-2.39-2.1-3.82-.6-1.55-.9-3.04-.9-4.47 0-1.65.36-3.07 1.08-4.25.57-.96 1.33-1.73 2.29-2.29.96-.56 2-.86 3.12-.89.61-.01 1.41.19 2.41.6 1 .4 1.64.6 1.93.6.21 0 .89-.22 2.05-.66 1.1-.4 2.03-.57 2.79-.5 2.06.17 3.62.98 4.67 2.42-1.85 1.12-2.78 2.7-2.78 4.76 0 1.9.7 3.48 2.1 4.73.62.55 1.31.93 2.07 1.16-.17.49-.36.95-.58 1.38z"/>
              </svg>
              Continue with Apple
            </button>
          </div>

          <div className="mt-6 text-center">
            <Link href="/sign-up" className="text-emerald-700 hover:text-emerald-800">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
