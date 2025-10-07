import { NextRequest, NextResponse } from 'next/server'
import { readJson, writeJson } from '@/lib/fs'
import type { Lead } from '@/lib/types'
import { randomUUID } from 'crypto'

const FILE = 'leads.json'

export async function GET() {
  const items = await readJson<Lead[]>(FILE, [])
  return NextResponse.json(items)
}

export async function POST(req: NextRequest) {
  const body = await req.json() as Partial<Lead>
  const items = await readJson<Lead[]>(FILE, [])
  const newLead: Lead = {
    id: randomUUID(),
    firstName: body.firstName ?? 'New',
    lastName: body.lastName ?? 'Lead',
    email: body.email,
    phone: body.phone,
    lastInteraction: new Date().toISOString().slice(0,10),
    preferences: body.preferences,
    status: body.status
  }
  items.unshift(newLead)
  await writeJson(FILE, items)
  return NextResponse.json(newLead, { status: 201 })
}
