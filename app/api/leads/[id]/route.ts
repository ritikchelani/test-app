import { NextRequest, NextResponse } from 'next/server'
import { readJson, writeJson } from '@/lib/fs'
import type { Lead } from '@/lib/types'
import { randomUUID } from 'node:crypto'

const FILE = 'leads.json'

export async function GET(_: NextRequest, { params }: { params: { id: string }}) {
  const items = await readJson<Lead[]>(FILE, [])
  const item = items.find(i => i.id === params.id)
  if (!item) return NextResponse.json({ message: 'Not found' }, { status: 404 })
  return NextResponse.json(item)
}

export async function PUT(req: NextRequest, { params }: { params: { id: string }}) {
  const payload = await req.json() as Partial<Lead>
  const items = await readJson<Lead[]>(FILE, [])
  const idx = items.findIndex(i => i.id === params.id)
  if (idx === -1) return NextResponse.json({ message: 'Not found' }, { status: 404 })
  items[idx] = { ...items[idx], ...payload }
  await writeJson(FILE, items)
  return NextResponse.json(items[idx])
}
