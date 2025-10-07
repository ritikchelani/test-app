import Link from 'next/link'
import Image from 'next/image'

export default function AppShell({ children }:{ children: React.ReactNode }){
  return (
    <div className="min-h-screen grid grid-cols-[280px_1fr]">
      <aside className="bg-[#E3F2E8] border-r border-emerald-100 flex flex-col">
        <div className="px-5 py-5 flex items-center gap-3">
          <Image src="/logo.jpg?v=2" alt="logo" width={40} height={40} className="rounded-2xl"/>
          <span className="font-extrabold text-[18px] text-gray-800">WellVantage</span>
        </div>
        <nav className="px-3 space-y-1 text-[14px]">
          <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/70 text-gray-700">
            <span>🏠</span> <span>Dashboard</span>
          </Link>
          <Link href="/dashboard/leads" className="flex items-center gap-3 rounded-lg px-3 py-2 bg-white border border-emerald-200 text-emerald-700 font-semibold">
            <span>📋</span> <span>Lead Management</span>
          </Link>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>🧲</span> <span>WellVantage Leads</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>👥</span> <span>Member Management</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>💳</span> <span>Membership Management</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>🪪</span> <span>Attendance Tracking</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>🧑‍💼</span> <span>Employee Management</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>💹</span> <span>Revenue Management</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>💸</span> <span>Expense Management & Profit</span></span>
          <span className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-600"><span>🏋️</span> <span>Workout Management</span></span>
        </nav>
        <div className="mt-auto p-4 space-y-4">
          <div className="rounded-xl bg-[#CFE8DA] p-3 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-emerald-200 grid place-items-center">👤</div>
            <div>
              <div className="font-semibold text-gray-800">David Smith</div>
              <div className="text-xs text-gray-600">Admin</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-gray-700 text-sm px-1">
            <span>🚪</span> <span>Logout</span>
          </div>
        </div>
      </aside>
      <main className="bg-white">{children}</main>
    </div>
  )
}

