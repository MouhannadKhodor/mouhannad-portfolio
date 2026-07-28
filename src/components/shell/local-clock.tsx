"use client";

import { profile } from "@/content/profile";
import { useLocalTime } from "@/lib/client-state";

/**
 * Beirut local time. Renders a `--:--` placeholder on the server and during the
 * first client render — a server-rendered clock would hydrate to a different
 * string, and a wrong time is worse than a late one.
 */
export function LocalClock() {
  const time = useLocalTime(profile.timezone);

  return (
    <p className="font-mono text-body-sm tabular-nums text-ink">
      {time}
      <span className="ml-1.5 text-mono-xs uppercase tracking-[0.08em] text-ink-faint">
        {profile.locationShort}
      </span>
    </p>
  );
}
