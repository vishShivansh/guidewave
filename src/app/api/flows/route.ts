import { NextRequest, NextResponse } from 'next/server'
import { getAll, upsert, type Flow } from '@/lib/db'
import crypto from 'crypto'

export async function GET() {
  const flows = getAll()
  return NextResponse.json({ flows })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const id = crypto.randomUUID()
  const flow: Flow = {
    id,
    name: body.name || 'Untitled Flow',
    domainPattern: body.domainPattern || '*',
    locale: body.locale || 'en',
    createdAt: new Date().toISOString(),
    steps: body.steps || []
  }
  upsert(flow)
  return NextResponse.json({ flow }, { status: 201 })
}
