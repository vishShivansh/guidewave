import fs from 'fs'
import path from 'path'

export type Step = {
  id: string
  order: number
  selector: string
  action: 'click' | 'input' | 'navigate' | 'wait'
  value?: string
  copy?: string
  guard?: { expectVisible?: boolean, containsText?: string }
}

export type Flow = {
  id: string
  name: string
  domainPattern: string
  locale: string
  createdAt: string
  steps: Step[]
}

const DATA_PATH = path.join(process.cwd(), 'flows.json')

function ensureFile() {
  if (!fs.existsSync(DATA_PATH)) fs.writeFileSync(DATA_PATH, JSON.stringify({ flows: [] }, null, 2))
}

export function getAll(): Flow[] {
  ensureFile()
  const raw = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'))
  return raw.flows as Flow[]
}

export function saveAll(flows: Flow[]) {
  fs.writeFileSync(DATA_PATH, JSON.stringify({ flows }, null, 2))
}

export function getById(id: string) {
  return getAll().find(f => f.id === id) || null
}

export function upsert(flow: Flow) {
  const all = getAll()
  const idx = all.findIndex(f => f.id === flow.id)
  if (idx === -1) all.push(flow)
  else all[idx] = flow
  saveAll(all)
}

export function remove(id: string) {
  const all = getAll().filter(f => f.id !== id)
  saveAll(all)
}
