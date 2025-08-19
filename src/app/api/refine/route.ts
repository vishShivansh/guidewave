import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  // Deterministic stub for demo
  const body = await req.json().catch(() => ({}));
  const steps = (body?.steps || []).map((s:any, idx:number) => ({
    ...s,
    selectorCandidates: (s.selectorCandidates || []).map((c:any) => ({ ...c, confidence: c.confidence ?? 0.8 })),
    copy: {
      title: s.copy?.title || `Step ${idx+1}`,
      body: s.copy?.body || `Do the thing described in step ${idx+1}.`
    },
  }));

  const refined = {
    locale: body?.locale || "en",
    steps,
    guards: [
      { name: "element-visible", rule: "el.offsetParent !== null" },
      { name: "not-disabled", rule: "!el.disabled" },
    ]
  };

  return NextResponse.json({ ok: true, refined });
}
