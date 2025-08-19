'use client'
import useSWR from 'swr'
import { useParams } from 'next/navigation'
import { useEffect, useRef } from 'react'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function Preview() {
  const { id } = useParams<{id: string}>()
  const { data } = useSWR(`/api/flows/${id}`, fetcher)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(()=>{
    if (!data?.flow) return
    // @ts-ignore
    if (!window.GuideWave) return
    // Create a fake page to interact with
    const mount = ref.current!
    mount.innerHTML = `<div id="demo" style="padding:16px">
      <h2>Demo Page</h2>
      <p>Use your flow to drive animated navigation here.</p>
      <input id="email" placeholder="email" style="padding:8px;border-radius:8px;border:1px solid #555;" />
      <button id="startBtn" style="margin-left:8px;padding:8px 12px;border-radius:8px;border:0;background:#3b82f6;color:white">Start</button>
    </div>`
    // @ts-ignore
    window.GuideWave.play({ flow: data.flow, root: mount })
  }, [data])

  return (
    <div className="card p-4">
      <h2 className="text-lg font-semibold mb-3">Preview Player</h2>
      <div ref={ref} className="rounded-2xl p-4 bg-white text-black min-h-[360px]" />
      <p className="mt-3 text-sm text-neutral-400">This is a sandboxed preview area; in production, include <code>&lt;script src="/embed.js"&gt;</code> on your site and call <code>GuideWave.play()</code>.</p>
    </div>
  )
}
