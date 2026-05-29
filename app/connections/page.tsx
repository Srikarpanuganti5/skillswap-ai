import { ConnectionRequestCard } from "@/components/ConnectionRequestCard";
import { EmptyState } from "@/components/EmptyState";
import { Navbar } from "@/components/Navbar";
import { requireProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabaseServer";
import type { ConnectionRequest, Profile } from "@/lib/types";

async function attachProfiles(requests: ConnectionRequest[], profiles: Profile[]) {
  return requests.map((request) => ({
    ...request,
    sender: profiles.find((profile) => profile.id === request.sender_id),
    receiver: profiles.find((profile) => profile.id === request.receiver_id)
  }));
}

export default async function ConnectionsPage() {
  const { user } = await requireProfile();
  const supabase = await createClient();
  const { data: requests = [] } = await supabase
    .from("connection_requests")
    .select("*")
    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
    .order("created_at", { ascending: false });

  const ids = Array.from(new Set((requests as ConnectionRequest[]).flatMap((request) => [request.sender_id, request.receiver_id])));
  const { data: profiles = [] } = ids.length ? await supabase.from("profiles").select("*").in("id", ids) : { data: [] };
  const hydrated = await attachProfiles(requests as ConnectionRequest[], profiles as Profile[]);
  const sent = hydrated.filter((request) => request.sender_id === user.id);
  const received = hydrated.filter((request) => request.receiver_id === user.id);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Connections</p>
          <h1 className="mt-2 text-3xl font-semibold">Connection requests</h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <section>
            <h2 className="mb-3 text-xl font-semibold">Received</h2>
            <div className="space-y-4">
              {received.length ? received.map((request) => <ConnectionRequestCard key={request.id} request={request} direction="received" />) : <EmptyState title="No received requests" body="When another student connects with you, the request will appear here." />}
            </div>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-semibold">Sent</h2>
            <div className="space-y-4">
              {sent.length ? sent.map((request) => <ConnectionRequestCard key={request.id} request={request} direction="sent" />) : <EmptyState title="No sent requests" body="Send a request from the matches page to start a skill-swap conversation." actionHref="/matches" actionLabel="Find matches" />}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
