"use client";

import { useState } from "react";
import type { ConnectionRequest } from "@/lib/types";
import { friendlyDate } from "@/lib/utils";
import { LoadingSpinner } from "./LoadingSpinner";

export function ConnectionRequestCard({ request, direction }: { request: ConnectionRequest; direction: "sent" | "received" }) {
  const [status, setStatus] = useState(request.status);
  const [loading, setLoading] = useState(false);
  const person = direction === "sent" ? request.receiver : request.sender;

  async function update(nextStatus: "accepted" | "rejected") {
    setLoading(true);
    const response = await fetch("/api/connection-request", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: request.id, status: nextStatus })
    });
    setLoading(false);
    if (response.ok) setStatus(nextStatus);
  }

  return (
    <article className="card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="font-semibold">{person?.full_name || "Student"}</h3>
          <p className="text-sm text-neutral-600">{person?.major || "Peer learner"}</p>
          <p className="mt-1 text-xs text-neutral-500">{friendlyDate(request.created_at)}</p>
        </div>
        <span className="w-fit rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold capitalize text-neutral-700">{status}</span>
      </div>
      {request.message ? <p className="mt-4 rounded-lg bg-neutral-50 p-3 text-sm leading-6 text-neutral-700">{request.message}</p> : null}
      {direction === "received" && status === "pending" ? (
        <div className="mt-4 flex gap-2">
          <button className="btn-primary" onClick={() => update("accepted")} disabled={loading}>
            {loading ? <LoadingSpinner label="Updating" /> : "Accept"}
          </button>
          <button className="btn-secondary" onClick={() => update("rejected")} disabled={loading}>
            Reject
          </button>
        </div>
      ) : null}
    </article>
  );
}
