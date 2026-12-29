"use client";

import { useEffect, useState } from "react";

export function LocalTime({
  timezone,
  location,
  utcLabel,
}: {
  timezone: string;
  location: string;
  utcLabel: string;
}) {
  const [stamp, setStamp] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    const timeout = window.setTimeout(() => setStamp(format()), 0);
    const id = window.setInterval(() => setStamp(format()), 30_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, [timezone]);

  return (
    <span>
      {[location, utcLabel, stamp].filter(Boolean).join(" · ")}
    </span>
  );
}
