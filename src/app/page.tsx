// "use client";
// import { Flow, FlowStep } from "@/types/types";
// import { useEffect, useState } from "react";

// export default function Dashboard() {
//   const [name, setName] = useState("");
//   const [domain, setDomain] = useState("");
//   const [flows, setFlows] = useState<Flow[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   async function load() {
//     const res = await fetch("/api/flows", { cache: "no-store" });
//     const json = await res.json();
//     setFlows(json.data || []);
//   }

//   useEffect(() => { load(); }, []);

//   const sampleSteps: FlowStep[] = [
//     {
//       order: 1,
//       selectorCandidates: [{ type: "css", value: "button", confidence: 0.5 }],
//       action: { type: "tooltip", text: "Click the main button to start." },
//       copy: { title: "Welcome", body: "This is a sample onboarding step." },
//     },
//     {
//       order: 2,
//       selectorCandidates: [{ type: "text", value: "Sign up", confidence: 0.7 }],
//       action: { type: "tooltip", text: "Hit Sign up to create your account." },
//       copy: { title: "Sign up", body: "Create your account quickly." },
//     },
//   ];

//   async function createFlow() {
//     setError(null);
//     setLoading(true);
//     try {
//       const payload: Flow = {
//         name: name || "Demo Flow",
//         domain_pattern: domain || "localhost",
//         data: { steps: sampleSteps, locale: "en" }
//       };
//       const res = await fetch("/api/flows", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const json = await res.json();
//       if (!json.ok) throw new Error(json.error || "Failed");
//       setName("");
//       setDomain("");
//       await load();
//     } catch (e:any) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main className="p-6 max-w-3xl mx-auto space-y-6">
//       <h1 className="text-3xl font-bold">GuideWave Dashboard</h1>
//       <section className="p-4 rounded-xl border">
//         <h2 className="text-xl font-semibold mb-2">Create a Flow</h2>
//         <div className="grid gap-2">
//           <input className="border rounded p-2" placeholder="Flow name"
//             value={name} onChange={e=>setName(e.target.value)} />
//           <input className="border rounded p-2" placeholder="Domain pattern (e.g. localhost)"
//             value={domain} onChange={e=>setDomain(e.target.value)} />
//           <button onClick={createFlow} disabled={loading}
//             className="px-3 py-2 rounded bg-black text-white">
//             {loading ? "Creating..." : "Create Flow"}
//           </button>
//           {error && <p className="text-red-600">{error}</p>}
//         </div>
//       </section>

//       <section className="p-4 rounded-xl border">
//         <h2 className="text-xl font-semibold mb-2">Flows</h2>
//         <ul className="space-y-3">
//           {flows.map((f) => (
//             <li key={f.id} className="border rounded p-3">
//               <div className="font-medium">{f.name}</div>
//               <div className="text-sm opacity-70">domain: {f.domain_pattern || "-"}</div>
//               <div className="text-xs mt-1">id: {f.id}</div>
//             </li>
//           ))}
//           {flows.length === 0 && <li className="opacity-60">No flows yet.</li>}
//         </ul>
//       </section>
//     </main>
//   );
// }


export default function Page() {
  if (typeof window !== 'undefined') {
    window.location.href = '/dashboard'
  }
  return null
}
