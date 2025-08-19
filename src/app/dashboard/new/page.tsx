'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewFlow() {
  const [name, setName] = useState('Onboarding Tour')
  const [domainPattern, setDomainPattern] = useState('*')
  const router = useRouter()

  return (
    <div className="card p-4 grid gap-3">
      <h2 className="text-lg font-semibold">Create New Flow</h2>
      <label className="label">Name</label>
      <input className="input" value={name} onChange={e=>setName(e.target.value)} />
      <label className="label">Domain Pattern (e.g., example.com or *)</label>
      <input className="input" value={domainPattern} onChange={e=>setDomainPattern(e.target.value)} />
      <button className="btn w-fit" onClick={async ()=>{
        const res = await fetch('/api/flows',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name, domainPattern, steps: [] })})
        const { flow } = await res.json()
        router.push(`/dashboard/${flow.id}`)
      }}>Create</button>
    </div>
  )
}
