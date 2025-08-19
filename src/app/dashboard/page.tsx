'use client'
import { useState } from 'react'
import useSWR from 'swr'
const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function Dashboard() {
  const { data, mutate } = useSWR('/api/flows', fetcher)
  const [loading, setLoading] = useState(false)

  return (
    <main className="grid gap-4">
      <section className="card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Flows</h2>
          <a className="btn" href="/dashboard/new">+ New Flow</a>
        </div>
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {data?.flows?.map((f: any) => (
            <div key={f.id} className="p-4 rounded-2xl border border-neutral-800">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{f.name}</div>
                  <div className="text-sm text-neutral-400">{f.domainPattern} • {new Date(f.createdAt).toLocaleString()}</div>
                </div>
                <a className="badge" href={`/dashboard/${f.id}`}>Edit</a>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="btn" onClick={async () => {
                  setLoading(true)
                  try {
                    await navigator.clipboard.writeText(`<script src="http://localhost:3000/embed.js"></script>`)
                    alert('Embed snippet copied to clipboard!')
                  } finally { setLoading(false) }
                }}>{loading ? 'Copying...' : 'Copy Embed Snippet'}</button>
                <a className="badge" href={`/dashboard/preview/${f.id}`}>Preview Player</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
