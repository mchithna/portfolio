"use client";

import { useSyncExternalStore } from "react";

function formatStamp(timezone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function subscribeClock(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(id);
}

export function LocalTime({
  timezone,
  location,
  utcLabel,
}: {
  timezone: string;
  location: string;
  utcLabel: string;
}) {
  const stamp = useSyncExternalStore(
    subscribeClock,
    () => formatStamp(timezone),
    () => "--:--",
  );

  return (
    <span>
      {location} · {utcLabel} · {stamp}
    </span>
  );
}
