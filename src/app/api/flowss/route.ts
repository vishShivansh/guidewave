import { supabaseServer } from "@/lib/supabaseServer";
import { Flow } from "@/types/types";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const domain = searchParams.get("domain"); // optional filter

  const query = supabaseServer.from("flows").select("*").order("created_at", { ascending: false });
  const { data, error } = await (domain ? query.ilike("domain_pattern", `%${domain}%`) : query);

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, data });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Flow;
    if (!body?.name) throw new Error("name required");

    const { data, error } = await supabaseServer.from("flows").insert({
      name: body.name,
      org_id: body.org_id ?? null,
      domain_pattern: body.domain_pattern ?? null,
      data: body.data ?? { steps: [] },
    }).select("*").single();

    if (error) throw error;
    return NextResponse.json({ ok: true, data });
  } catch (e:any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
  }
}
