"use client";

import { useEffect, useState } from "react";

export function useDelhiClock() {
  const [timeStr, setTimeStr] = useState("—:— IST");
  const [isDaytime, setIsDaytime] = useState(true);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      const hr = Number(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          hour12: false,
        }).format(now),
      );
      setTimeStr(`${fmt} IST`);
      setIsDaytime(hr >= 6 && hr < 19);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return { timeStr, isDaytime };
}
