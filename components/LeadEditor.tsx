"use client"
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function LeadEditor({ lead }:{ lead: any }){
  const [tab,setTab]=useState<'basic'|'prefs'|'status'>('basic')
  const [form,setForm]=useState<any>({ ...lead })
  const field = "w-full h-12 rounded-2xl text-[15px] shadow-sm border border-gray-200 bg-white px-4 outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500";
  const labelCls = "block text-sm font-medium text-gray-700 mb-2";

  async function updateLead(){
    try{
      const res = await fetch(`/api/leads/${lead.id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      if(!res.ok) throw new Error('Update failed')
      toast.success('Lead updated')
    }catch(err:any){
      toast.error(err.message || 'Could not update lead')
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-extrabold text-gray-800">Lead Management</h1>
      <div className="mt-6 flex gap-10 border-b">
        <button onClick={()=>setTab('basic')} className={`py-3 ${tab==='basic'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Basic</button>
        <button onClick={()=>setTab('prefs')} className={`py-3 ${tab==='prefs'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Preferences</button>
        <button onClick={()=>setTab('status')} className={`py-3 ${tab==='status'?'font-semibold text-emerald-700 border-b-2 border-emerald-500':'text-gray-600'}`}>Status</button>
      </div>

      {tab==='basic' && (
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelCls}>First Name*</label>
            <input defaultValue={lead.firstName} onChange={e=>setForm((f:any)=>({...f,firstName:e.target.value}))} className={field} />
          </div>
          <div>
            <label className={labelCls}>Last Name*</label>
            <input defaultValue={lead.lastName} onChange={e=>setForm((f:any)=>({...f,lastName:e.target.value}))} className={field} />
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-3">
            <div>
              <label className={labelCls}>Phone</label>
              <select className={`${field} pr-8`}><option>+91</option></select>
            </div>
            <div>
              <label className="invisible block mb-2">.</label>
              <input defaultValue={lead.phone} onChange={e=>setForm((f:any)=>({...f,phone:e.target.value}))} className={field} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input defaultValue={lead.email} onChange={e=>setForm((f:any)=>({...f,email:e.target.value}))} className={field} />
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
          <div className="md:col-span-2 flex justify-center mt-4"><button onClick={updateLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Update</button></div>
        </section>
      )}

      {tab==='prefs' && (
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelCls}>Activity Level</label>
            <select className={`${field} pr-8`}><option>very active</option><option>active</option><option>moderate</option><option>light</option></select>
          </div>
          <div>
            <label className={labelCls}>Wellness Goals</label>
            <select className={`${field} pr-8`}><option>lose weight</option><option>gain muscle</option><option>general fitness</option><option>rehab</option></select>
          </div>
          <div>
            <label className={labelCls}>Primary Fitness Focus</label>
            <select className={`${field} pr-8`}><option>Gym workout</option><option>Yoga</option><option>Crossfit</option><option>Cardio</option></select>
          </div>
          <div>
            <label className={labelCls}>Preferred Gym Time</label>
            <select className={`${field} pr-8`}><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
          </div>
          <div>
            <label className={labelCls}>Preferred Workout Intensity</label>
            <select className={`${field} pr-8`}><option>Light</option><option>Medium</option><option>High</option></select>
          </div>
          <div>
            <label className={labelCls}>Medical Concerns</label>
            <select className={`${field} pr-8`}><option>Diabetes</option><option>None</option></select>
          </div>
          <div>
            <label className={labelCls}>Previous Gym Experience</label>
            <select className={`${field} pr-8`}><option>yes</option><option>no</option></select>
          </div>
          <div className="md:col-span-2 flex justify-center mt-2"><button onClick={updateLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Update</button></div>
        </section>
      )}

      {tab==='status' && (
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className={labelCls}>Inquiry Date</label>
            <input type="date" className={field} defaultValue={lead.status?.inquiryDate} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, inquiryDate:e.target.value} }))} />
          </div>
          <div>
            <label className={labelCls}>Assigned To Admin/Receptionist</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, assignedTo:e.target.value} }))}><option>Ram Mohan</option><option>Ratna Pathak</option></select>
          </div>
          <div>
            <label className={labelCls}>Interest Level</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, interest:e.target.value} }))}><option>Hot</option><option>Warm</option><option>Cold</option></select>
          </div>
          <div>
            <label className={labelCls}>Follow Up Status</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, followUp:e.target.value} }))}><option>Needs Follow Up</option><option>Scheduled</option><option>Done</option></select>
          </div>
          <div>
            <label className={labelCls}>Preferred Package</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, preferredPackage:e.target.value} }))}><option>Package</option></select>
          </div>
          <div>
            <label className={labelCls}>Preferred PT Package (If Any)</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, preferredPT:e.target.value} }))}><option>Package</option></select>
          </div>
          <div>
            <label className={labelCls}>How They Heard About The Gym</label>
            <select className={`${field} pr-8`} onChange={e=>setForm((f:any)=>({ ...f, status:{...f.status, heardVia:e.target.value} }))}><option>Social Media</option><option>Friend</option></select>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 gap-4">
            <div className="grid grid-cols-[220px_1fr] gap-3 items-center">
              <input type="date" className={field}/>
              <input className={field} placeholder="Called the customer again."/>
            </div>
            <div className="grid grid-cols-[220px_1fr] gap-3 items-center">
              <input type="date" className={field}/>
              <input className={field} placeholder="Customer walked in, offered 10% discount."/>
            </div>
            <div className="grid grid-cols-[220px_1fr] gap-3 items-center">
              <input type="date" className={field}/>
              <input className={`${field} bg-gray-100`} placeholder="Lead created."/>
            </div>
          </div>
          <div className="md:col-span-2 flex justify-center mt-2"><button onClick={updateLead} className="px-10 h-12 rounded-full bg-[#26A042] hover:bg-green-600 text-white font-semibold">Update</button></div>
        </section>
      )}
    </div>
  )
}
