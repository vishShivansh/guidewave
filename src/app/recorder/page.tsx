"use client";

import { eventWithTime } from "@/types/rrweb";
import { useEffect, useRef, useState } from "react";
import { record } from "rrweb";

function hashUser() {
  // super naive
  return (typeof window !== "undefined" && (localStorage.getItem("uid") || (() => {
    const v = Math.random().toString(36).slice(2);
    localStorage.setItem("uid", v);
    return v;
  })())) || "anon";
}

export default function RecorderPage() {
  const stopRef = useRef<null | (() => void)>(null);
  const [count, setCount] = useState(0);
  const [flowId, setFlowId] = useState<string>(""); // optional for associating events

  useEffect(() => {
    const stop = record({
      emit(e: eventWithTime) {
        // sanitize inputs (very basic example)
        if ((e as any).type === 3 && (e as any).data?.text) {
          (e as any).data.text = "[REDACTED]";
        }
        setCount(c => c + 1);
        // batch-send or send singular for demo
        fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            flow_id: flowId || null,
            user_hash: hashUser(),
            event_type: "rrweb",
            meta: e
          })
        }).catch(()=>{});
      }
    });
    stopRef.current = stop ?? (() => {});
    return () => { if (typeof stop === "function") stop(); };
  }, [flowId]);

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Recorder (rrweb)</h1>
      <div className="grid gap-2">
        <input placeholder="Optional flow_id to tag events" className="border p-2 rounded"
          value={flowId} onChange={e=>setFlowId(e.target.value)} />
        <div className="text-sm opacity-70">Events captured: {count}</div>
        <p className="text-xs opacity-70">PII masking demo: input text is replaced by "[REDACTED]". Improve as needed.</p>
      </div>
    </main>
  );
}
