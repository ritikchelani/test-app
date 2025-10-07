"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import AppShell from '@/components/AppShell'
import toast from 'react-hot-toast'
import CreateLeadEditor from '@/components/CreateLeadEditor'

export default function LeadsPage(){
  const [leads,setLeads]=useState<any[]>([])
  const [open,setOpen]=useState(false)

  useEffect(()=>{
    fetch('/api/leads',{cache:'no-store'}).then(r=>r.json()).then(setLeads).catch(()=>toast.error('Failed to load leads'))
  },[])

  return (
    <AppShell>
      <div className="min-h-screen bg-white relative">
        <div className="border-b bg-white">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <h2 className="text-[22px] font-extrabold">Lead Management</h2>
            <button onClick={()=>setOpen(true)} className="h-10 px-4 rounded-full bg-[#26A042] hover:bg-green-600 text-white text-sm font-semibold">+ Add Lead</button>
          </div>
        </div>

        <main className="max-w-6xl mx-auto p-6">
          <div className="flex items-center gap-8 border-b">
            <button className="py-3 border-b-2 border-emerald-500 font-semibold text-emerald-700">Active</button>
            <button className="py-3 text-gray-500">Archived</button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[280px]">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input className="w-full rounded-xl border border-gray-200 pl-9 pr-3 py-3 bg-white" placeholder="Search"/>
            </div>
            <select className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">
              <option>Last interaction : 1 June 2025</option>
            </select>
            <button className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">Interest Level</button>
            <button className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">Assigned to</button>
            <button className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">Created At ↑↓</button>
            <button className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm">Name Alphabetical ↑↓</button>
          </div>

          <div className="mt-5 rounded-2xl border border-gray-200 overflow-hidden bg-white">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Name</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Interest Level</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Assigned to</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Last Interaction</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Follow Up</th>
                  <th className="text-left font-semibold text-gray-700 py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l)=> (
                  <tr key={l.id} className="hover:bg-gray-50 border-t border-gray-100">
                    <td className="py-3 px-4">
                      <Link href={`/dashboard/leads/${l.id}`} className="text-emerald-600 hover:text-emerald-700 font-medium underline">{l.firstName} {l.lastName}</Link>
                    </td>
                    <td className="py-3 px-4">
                      {l.status?.interest === 'Hot' && <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-50 text-red-700 border border-red-200">Hot</span>}
                      {l.status?.interest === 'Warm' && <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">Warm</span>}
                      {l.status?.interest === 'Cold' && <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">Cold</span>}
                    </td>
                    <td className="py-3 px-4">{l.status?.assignedTo ?? '—'}</td>
                    <td className="py-3 px-4">{l.lastInteraction ?? '—'}</td>
                    <td className="py-3 px-4"><span className="text-amber-600 font-medium">Need Follow Up</span></td>
                    <td className="py-3 px-4 text-gray-500">💬 📞 ⛭</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="p-4 flex items-center justify-between text-sm text-gray-500">
              <div>Showing 1 to 10 of {Math.max(leads.length,68)} entries</div>
              <div className="flex items-center gap-3">
                <button className="text-gray-400">‹</button>
                <button className="text-emerald-600 font-semibold">1</button>
                <button className="text-gray-600">2</button>
                <span>…</span>
                <button className="text-gray-600">10</button>
                <button className="text-gray-400">›</button>
              </div>
            </div>
          </div>
        </main>

        {open && (
          <div className="fixed inset-0 bg-black/40 grid place-items-center z-50">
            <CreateLeadEditor onClose={()=>setOpen(false)} onCreated={(lead:any)=>setLeads((ls)=>[lead,...ls])}/>
          </div>
        )}
      </div>
    </AppShell>
  )
}
