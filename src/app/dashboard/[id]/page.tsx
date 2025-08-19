'use client'
import useSWR from 'swr'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'

type Step = { id: string; order: number; selector: string; action: 'click'|'input'|'navigate'|'wait'; value?: string; copy?: string; guard?: { expectVisible?: boolean, containsText?: string } }

const fetcher = (url: string) => fetch(url).then(r => r.json())
const uid = () => crypto.randomUUID()

export default function Editor() {
  const { id } = useParams<{id: string}>()
  const { data, mutate } = useSWR(`/api/flows/${id}`, fetcher)
  const router = useRouter()
  const [saving, setSaving] = useState(false)

  if (!data?.flow) return <div className="card p-4">Loading...</div>
  const flow = data.flow

  const save = async (nextSteps: Step[]) => {
    setSaving(true)
    try {
      await fetch(`/api/flows/${id}`, { method: 'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ...flow, steps: nextSteps }) })
      await mutate()
    } finally { setSaving(false) }
  }

  return (
    <div className="grid gap-4">
      <div className="card p-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">{flow.name}</h2>
            <div className="text-sm text-neutral-400">{flow.domainPattern}</div>
          </div>
          <div className="flex gap-2">
            <a className="badge" href={`/dashboard/preview/${flow.id}`}>Preview Player</a>
            <button className="btn" onClick={()=>router.push('/dashboard')}>Back</button>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="font-medium mb-3">Steps</h3>
        <div className="grid gap-3">
          {flow.steps.sort((a:Step,b:Step)=>a.order-b.order).map((s: Step, i: number) => (
            <div key={s.id} className="p-3 rounded-xl border border-neutral-800">
              <div className="grid md:grid-cols-5 gap-2 items-center">
                <div className="md:col-span-2">
                  <label className="label">Selector</label>
                  <input className="input" value={s.selector} onChange={e=>{
                    const next = [...flow.steps]; next[i] = { ...s, selector: e.target.value }; save(next)
                  }} />
                </div>
                <div>
                  <label className="label">Action</label>
                  <select className="input" value={s.action} onChange={e=>{
                    const next = [...flow.steps]; next[i] = { ...s, action: e.target.value as any }; save(next)
                  }}>
                    <option>click</option>
                    <option>input</option>
                    <option>navigate</option>
                    <option>wait</option>
                  </select>
                </div>
                <div>
                  <label className="label">Value</label>
                  <input className="input" value={s.value||''} onChange={e=>{
                    const next = [...flow.steps]; next[i] = { ...s, value: e.target.value }; save(next)
                  }}/>
                </div>
                <div>
                  <label className="label">Copy</label>
                  <input className="input" value={s.copy||''} onChange={e=>{
                    const next = [...flow.steps]; next[i] = { ...s, copy: e.target.value }; save(next)
                  }}/>
                </div>
              </div>
              <div className="mt-2 text-xs text-neutral-400">Guard: visible?<input type="checkbox" className="ml-2" checked={s.guard?.expectVisible||false} onChange={e=>{
                const next = [...flow.steps]; next[i] = { ...s, guard: { ...(s.guard||{}), expectVisible: e.target.checked } }; save(next)
              }}/></div>
              <div className="mt-2 flex gap-2">
                <button className="badge" onClick={()=>{
                  const next = flow.steps.filter((_:any, idx:number)=>idx!==i).map((x:any, idx:number)=>({...x, order: idx+1}))
                  save(next)
                }}>Delete</button>
                <button className="badge" onClick={()=>{
                  if (i===0) return;
                  const next = [...flow.steps]
                  ;[next[i-1], next[i]] = [{...next[i], order: i},{...next[i-1], order: i+1}]
                  save(next)
                }}>↑</button>
                <button className="badge" onClick={()=>{
                  if (i===flow.steps.length-1) return;
                  const next = [...flow.steps]
                  ;[next[i+1], next[i]] = [{...next[i], order: i+2},{...next[i+1], order: i+1}]
                  save(next)
                }}>↓</button>
              </div>
            </div>
          ))}
          <button className="btn w-fit" onClick={()=>{
            const next = [...flow.steps, { id: uid(), order: flow.steps.length+1, selector: 'button', action: 'click', copy: 'Click the button', guard: { expectVisible: true } }]
            save(next)
          }}>+ Add Step</button>
          <div className="text-sm text-neutral-400">{saving ? 'Saving...' : ' '}</div>
        </div>
      </div>
    </div>
  )
}
