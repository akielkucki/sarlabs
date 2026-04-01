"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface ServerStatus {
  online: boolean;
  players?: {
    online: number;
    max: number;
  };
}

export default function PlayerCount() {
  const [status, setStatus] = useState<ServerStatus | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStatus() {
      try {
        const res = await fetch(
          "https://api.mcstatus.io/v2/status/java/sarlabs.minehut.com"
        );
        if (!res.ok) throw new Error("API error");
        const data: ServerStatus = await res.json();
        if (!cancelled) setStatus(data);
      } catch {
        if (!cancelled) setStatus({ online: false });
      }
    }

    fetchStatus();

    // Refresh every 60 seconds
    const interval = setInterval(fetchStatus, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  // Loading state
  if (status === null) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-muted/40 animate-pulse" />
        <span>Checking server status...</span>
      </div>
    );
  }

  // Offline state
  if (!status.online) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className="inline-block h-2.5 w-2.5 rounded-full bg-muted/50" />
        <span>Server offline</span>
      </div>
    );
  }

  // Online state
  const count = status.players?.online ?? 0;

  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <motion.span
        className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-400"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span>
        <span className="font-semibold text-foreground">
          {count.toLocaleString()}
        </span>{" "}
        {count === 1 ? "Player" : "Players"} Online
      </span>
    </div>
  );
}
