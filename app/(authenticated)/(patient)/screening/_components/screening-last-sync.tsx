"use client";

import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";

export type SyncStatus = "idle" | "syncing" | "synced";

type ScreeningLastSyncProps = {
  syncStatus: SyncStatus;
  lastSyncedAt: Date | null;
};

export default function ScreeningLastSync({
  syncStatus,
  lastSyncedAt,
}: ScreeningLastSyncProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    if (!lastSyncedAt) return;

    const interval = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(interval);
  }, [lastSyncedAt]);

  const minutesAgo = lastSyncedAt
    ? Math.max(0, Math.floor((now.getTime() - lastSyncedAt.getTime()) / 60_000))
    : null;

  return (
    <div
      className="flex min-h-10 items-center text-sm text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      {syncStatus === "syncing" ? (
        <div className="flex items-center gap-2 text-teal-700">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          <span>Menyimpan ke penyimpanan lokal...</span>
        </div>
      ) : minutesAgo !== null ? (
        <p>
          Terakhir disinkron {minutesAgo === 0 ? "baru saja" : `${minutesAgo} menit yang lalu`}.
        </p>
      ) : (
        <p>Jawaban akan disimpan otomatis.</p>
      )}
    </div>
  );
}
