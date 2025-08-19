import { NextRequest, NextResponse } from 'next/server'
import { getById, upsert, remove } from '@/lib/db'

export async function GET(_: NextRequest, { params }: { params: { id: string }}) {
  const flow = getById(params.id)
  if (!flow) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ flow })
}

export async function PUT(req: NextRequest, { params }: { params: { id: string }}) {
  const flow = getById(params.id)
  if (!flow) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const body = await req.json()
  const updated = { ...flow, ...body, steps: body.steps }
  upsert(updated)
  return NextResponse.json({ flow: updated })
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string }}) {
  remove(params.id)
  return NextResponse.json({ ok: true })
}
