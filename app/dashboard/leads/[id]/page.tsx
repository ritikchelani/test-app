import AppShell from '@/components/AppShell'
import { readJson } from '@/lib/fs'
import type { Lead } from '@/lib/types'
import { notFound } from 'next/navigation'
import LeadEditor from '@/components/LeadEditor'

export default async function LeadDetail({ params }:{ params:{ id:string }}){
  const items = await readJson<Lead[]>('leads.json', [])
  const lead = items.find(i=> i.id===params.id)
  if(!lead) return notFound()

  return (
    <AppShell>
      <LeadEditor lead={lead}/>
    </AppShell>
  )
}
