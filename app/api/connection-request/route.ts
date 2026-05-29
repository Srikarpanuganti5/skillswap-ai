import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabaseServer";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const { receiver_id, message } = await request.json();
  if (!receiver_id || receiver_id.startsWith("demo-")) {
    return NextResponse.json({ error: "Demo matches cannot receive real connection requests." }, { status: 400 });
  }

  const { data: existing } = await supabase
    .from("connection_requests")
    .select("id")
    .eq("sender_id", user.id)
    .eq("receiver_id", receiver_id)
    .maybeSingle();

  if (existing) return NextResponse.json({ request: existing });

  const { data, error } = await supabase
    .from("connection_requests")
    .insert({ sender_id: user.id, receiver_id, message })
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ request: data });
}

export async function PATCH(request: Request) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const { id, status } = await request.json();
  if (!["accepted", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid request status." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("connection_requests")
    .update({ status })
    .eq("id", id)
    .eq("receiver_id", user.id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ request: data });
}
