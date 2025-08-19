import { supabaseServer } from "@/lib/supabaseServer";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { flow_id, user_hash, event_type, meta } = body || {};
    if (!flow_id || !event_type) throw new Error("flow_id and event_type required");

    const { data, error } = await supabaseServer.from("events").insert({
      flow_id, user_hash: user_hash ?? null, event_type, meta: meta ?? {}
    }).select("*").single();

    if (error) throw error;
    return NextResponse.json({ ok: true, data });
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
