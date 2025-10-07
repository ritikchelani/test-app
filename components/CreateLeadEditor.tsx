"use client"
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function CreateLeadEditor({ onClose, onCreated }:{ onClose:()=>void; onCreated:(lead:any)=>void }){
  const [tab,setTab]=useState<'basic'|'prefs'|'status'>('basic')
  const [form,setForm]=useState<any>({ firstName:'', lastName:'', email:'', phone:'', preferences:{}, status:{} })
  const field = "w-full h-12 rounded-2xl text-[15px] shadow-sm border border-gray-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500";
  const labelCls = "block text-sm font-medium text-gray-700 mb-2";

  async function createLead(){
    try{
      const res = await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      if(!res.ok) throw new Error('Create failed')
      const created = await res.json()
      toast.success('Lead created')
      onCreated(created)
      onClose()
    }catch(err:any){ toast.error(err.message || 'Could not create lead') }
  }

  return (
    <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[85vh] overflow-y-auto">
      <div className="p-6 border-b flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Add Lead</h2>
        <button onClick={onClose} className="text-gray-500">✕</button>
      </div>
      <div className="p-6">
        <div className="flex gap-10 border-b">
          <button onClick={()=>setTab('basic')} className={`py-3 ${tab==='basic'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Basic</button>
          <button onClick={()=>setTab('prefs')} className={`py-3 ${tab==='prefs'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Preferences</button>
          <button onClick={()=>setTab('status')} className={`py-3 ${tab==='status'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Status</button>
        </div>

        {tab==='basic' && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelCls}>First Name*</label>
              <input value={form.firstName} onChange={e=>setForm({...form,firstName:e.target.value})} className={field} />
            </div>
            <div>
              <label className={labelCls}>Last Name*</label>
              <input value={form.lastName} onChange={e=>setForm({...form,lastName:e.target.value})} className={field} />
            </div>
            <div className="grid grid-cols-[110px_1fr] gap-3">
              <div>
                <label className={labelCls}>Phone</label>
                <select className={`${field} pr-8`}><option>+91</option></select>
              </div>
              <div>
                <label className="invisible block mb-2">.</label>
                <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className={field} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className={field} />
            </div>
            <div>
              <label className={labelCls}>Gender</label>
              <select className={`${field} pr-8`}><option>Male</option><option>Female</option><option>Other</option></select>
            </div>
            <div>
              <label className={labelCls}>Date of Birth</label>
              <input type="date" className={field} />
            </div>
            <div className="grid grid-cols-[1fr_90px] gap-3">
              <div>
                <label className={labelCls}>Height</label>
                <input className={field} />
              </div>
              <div>
                <label className="invisible block mb-2">.</label>
                <select className={`${field} pr-8`}><option>cm</option></select>
              </div>
            </div>
            <div className="grid grid-cols-[1fr_90px] gap-3">
              <div>
                <label className={labelCls}>Weight</label>
                <input className={field} />
              </div>
              <div>
                <label className="invisible block mb-2">.</label>
                <select className={`${field} pr-8`}><option>kg</option></select>
              </div>
            </div>
            <div className="md:col-span-2 flex justify-center mt-4"><button onClick={createLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Create</button></div>
          </section>
        )}

        {tab==='prefs' && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelCls}>Activity Level</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,activityLevel:e.target.value}})}><option>very active</option><option>active</option><option>moderate</option><option>light</option></select>
            </div>
            <div>
              <label className={labelCls}>Wellness Goals</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,wellnessGoals:e.target.value}})}><option>lose weight</option><option>gain muscle</option><option>general fitness</option><option>rehab</option></select>
            </div>
            <div>
              <label className={labelCls}>Primary Fitness Focus</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,focus:e.target.value}})}><option>Gym workout</option><option>Yoga</option><option>Crossfit</option><option>Cardio</option></select>
            </div>
            <div>
              <label className={labelCls}>Preferred Gym Time</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,preferredTime:e.target.value}})}><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
            </div>
            <div>
              <label className={labelCls}>Preferred Workout Intensity</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,intensity:e.target.value}})}><option>Light</option><option>Medium</option><option>High</option></select>
            </div>
            <div>
              <label className={labelCls}>Medical Concerns</label>
              <input className={field} onChange={e=>setForm({...form,preferences:{...form.preferences,medical:e.target.value}})} />
            </div>
            <div>
              <label className={labelCls}>Previous Gym Experience</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,preferences:{...form.preferences,prevGym:e.target.value}})}><option>yes</option><option>no</option></select>
            </div>
            <div className="md:col-span-2 flex justify-center mt-2"><button onClick={createLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Create</button></div>
          </section>
        )}

        {tab==='status' && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelCls}>Inquiry Date</label>
              <input type="date" className={field} onChange={e=>setForm({...form,status:{...form.status,inquiryDate:e.target.value}})} />
            </div>
            <div>
              <label className={labelCls}>Assigned To Admin/Receptionist</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,assignedTo:e.target.value}})}><option>Ram Mohan</option><option>Ratna Pathak</option></select>
            </div>
            <div>
              <label className={labelCls}>Interest Level</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,interest:e.target.value}})}><option>Hot</option><option>Warm</option><option>Cold</option></select>
            </div>
            <div>
              <label className={labelCls}>Follow Up Status</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,followUp:e.target.value}})}><option>Needs Follow Up</option><option>Scheduled</option><option>Done</option></select>
            </div>
            <div>
              <label className={labelCls}>Preferred Package</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,preferredPackage:e.target.value}})}><option>Package</option></select>
            </div>
            <div>
              <label className={labelCls}>Preferred PT Package (If Any)</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,preferredPT:e.target.value}})}><option>Package</option></select>
            </div>
            <div>
              <label className={labelCls}>How They Heard About The Gym</label>
              <select className={`${field} pr-8`} onChange={e=>setForm({...form,status:{...form.status,heardVia:e.target.value}})}><option>Social Media</option><option>Friend</option></select>
            </div>
            <div className="md:col-span-2 flex justify-center mt-2"><button onClick={createLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Create</button></div>
          </section>
        )}
      </div>
    </div>
  )
}
